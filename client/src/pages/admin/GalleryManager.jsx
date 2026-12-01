import { useEffect, useState, useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Upload, Edit3, Trash2, Star, GripVertical, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

function SortableGalleryCard({ item, canEdit, onEdit, onDelete, onToggleFeatured }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item._id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-stone-100 relative">
        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
        {canEdit && (
          <button
            type="button"
            {...attributes}
            {...listeners}
            className="absolute top-2 left-2 p-1.5 rounded bg-black/60 text-white cursor-grab"
            title="Drag to reorder"
          >
            <GripVertical className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          disabled={!canEdit}
          onClick={() => onToggleFeatured(item)}
          className={`absolute top-2 right-2 p-1.5 rounded cursor-pointer ${
            item.isFeatured ? 'bg-[#B8924A] text-white' : 'bg-black/50 text-white/70'
          }`}
          title="Toggle Featured"
        >
          <Star className={`w-3.5 h-3.5 ${item.isFeatured ? 'fill-current' : ''}`} />
        </button>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#B8924A] font-semibold">
            {item.category?.name}
          </span>
          <h3 className="font-medium text-sm text-stone-900 truncate">{item.title}</h3>
          {item.description && <p className="text-xs text-stone-500 line-clamp-1">{item.description}</p>}
        </div>
        {canEdit && (
          <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
            <button onClick={() => onEdit(item)} className="p-1.5 rounded border border-stone-200 text-stone-600 hover:bg-stone-50 cursor-pointer">
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onDelete(item)} className="p-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function GalleryManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();
  const sensors = useSensors(useSensor(PointerSensor));

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [uploadCat, setUploadCat] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [gRes, cRes] = await Promise.all([api.get('/admin/gallery'), api.get('/admin/categories')]);
      setItems(gRes.data.data || []);
      const cats = cRes.data.data || [];
      setCategories(cats);
      if (cats.length && !uploadCat) setUploadCat(cats[0]._id);
    } catch {
      showToast('Failed to load gallery', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast, uploadCat]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleMultiUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !uploadCat) return;
    setUploading(true);
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append('images', f));
      formData.append('folder', 'gallery');
      const uploadRes = await api.post('/admin/uploads/multiple', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const uploaded = uploadRes.data.data || [];
      const payload = uploaded.map((u, idx) => ({
        title: files[idx]?.name?.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'Studio Interior',
        description: '',
        imageUrl: u.url,
        publicId: u.publicId,
        category: uploadCat,
        isPublished: true,
      }));

      await api.post('/admin/gallery/bulk', { items: payload });
      showToast(`${uploaded.length} gallery image(s) added`);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Multi-upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id || filterCat !== 'all') return;
    const oldIndex = items.findIndex((i) => i._id === active.id);
    const newIndex = items.findIndex((i) => i._id === over.id);
    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);
    try {
      await api.put('/admin/gallery/reorder', { orderedIds: reordered.map((i) => i._id) });
      showToast('Gallery order updated');
    } catch {
      showToast('Failed to reorder gallery', 'error');
      loadAll();
    }
  };

  const handleToggleFeatured = async (item) => {
    try {
      const { data } = await api.put(`/admin/gallery/${item._id}`, { isFeatured: !item.isFeatured });
      setItems((prev) => prev.map((i) => (i._id === item._id ? data.data : i)));
      showToast(data.data.isFeatured ? 'Marked as featured' : 'Removed from featured');
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/admin/gallery/${editItem._id}`, {
        title: editItem.title,
        description: editItem.description,
        category: editItem.category?._id || editItem.category,
        isFeatured: editItem.isFeatured,
        isPublished: editItem.isPublished,
      });
      showToast('Gallery item updated');
      setEditItem(null);
      loadAll();
    } catch {
      showToast('Update failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/gallery/${deleteTarget._id}`);
      showToast('Gallery item deleted');
      setDeleteTarget(null);
      loadAll();
    } catch {
      showToast('Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const visibleItems =
    filterCat === 'all' ? items : items.filter((i) => (i.category?._id || i.category) === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Gallery Management</h1>
          <p className="text-sm text-stone-500">
            Multi-upload images (Cloudinary / Express), assign Home/Industrial/Commercial categories, and drag to reorder.
          </p>
        </div>
      </div>

      {/* Multi-Upload Bar */}
      {canEdit && (
        <div className="bg-white rounded-xl border border-stone-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase text-stone-600">Upload to Category:</span>
            <select
              value={uploadCat}
              onChange={(e) => setUploadCat(e.target.value)}
              className="px-3 py-2 border border-stone-300 rounded-lg text-sm"
            >
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>{uploading ? 'Uploading...' : 'Upload Multiple Images'}</span>
              <input type="file" multiple accept="image/*" onChange={handleMultiUpload} className="hidden" disabled={uploading} />
            </label>
          </div>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg text-xs"
          >
            <option value="all">View All (Drag Reorder Enabled)</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>Filter: {c.name}</option>
            ))}
          </select>
        </div>
      )}

      {loading ? (
        <div className="h-64 bg-white rounded-xl animate-pulse border border-stone-200" />
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={visibleItems.map((i) => i._id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleItems.map((item) => (
                <SortableGalleryCard
                  key={item._id}
                  item={item}
                  canEdit={canEdit}
                  onEdit={(it) => setEditItem({ ...it, category: it.category?._id || it.category })}
                  onDelete={setDeleteTarget}
                  onToggleFeatured={handleToggleFeatured}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {editItem && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Edit Gallery Item</h2>
              <button onClick={() => setEditItem(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-4 text-sm">
              <input
                required
                value={editItem.title}
                onChange={(e) => setEditItem({ ...editItem, title: e.target.value })}
                placeholder="Title"
                className="w-full px-3 py-2 border rounded-lg"
              />
              <textarea
                rows={2}
                value={editItem.description || ''}
                onChange={(e) => setEditItem({ ...editItem, description: e.target.value })}
                placeholder="Description"
                className="w-full px-3 py-2 border rounded-lg"
              />
              <select
                value={editItem.category}
                onChange={(e) => setEditItem({ ...editItem, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editItem.isFeatured}
                  onChange={(e) => setEditItem({ ...editItem, isFeatured: e.target.checked })}
                />
                <span className="text-xs">Featured Image</span>
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setEditItem(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-[#1E1B18] text-white rounded-lg">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Gallery Image"
        message={`Remove "${deleteTarget?.title}" from the gallery?`}
        confirmLabel="Delete"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
