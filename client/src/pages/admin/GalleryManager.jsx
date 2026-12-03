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
import AdminPageHeader from '../../components/admin/AdminPageHeader';

function SortableGalleryCard({ item, canEdit, onEdit, onDelete, onToggleFeatured }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item._id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="admin-card admin-card-hover flex flex-col">
      <div className="aspect-square bg-[#EFE9E1] relative overflow-hidden border-b border-[#1E1B18]/10">
        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
        {canEdit && (
          <button
            type="button"
            {...attributes}
            {...listeners}
            className="absolute top-2.5 left-2.5 p-1.5 bg-[#171411]/80 text-[#FAF8F5] cursor-grab"
            title="Drag to reorder"
          >
            <GripVertical className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          disabled={!canEdit}
          onClick={() => onToggleFeatured(item)}
          className={`absolute top-2.5 right-2.5 p-1.5 cursor-pointer transition-colors ${
            item.isFeatured ? 'bg-[#B8924A] text-[#171411]' : 'bg-[#171411]/65 text-white/75'
          }`}
          title="Toggle Featured"
        >
          <Star className={`w-3.5 h-3.5 ${item.isFeatured ? 'fill-current' : ''}`} />
        </button>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A] font-semibold">
            {item.category?.name}
          </span>
          <h3 className="font-heading text-xl font-normal text-[#1E1B18] truncate mt-0.5">{item.title}</h3>
          {item.description && (
            <p className="text-xs text-[#7A6F64] line-clamp-1 mt-0.5">{item.description}</p>
          )}
        </div>
        {canEdit && (
          <div className="flex justify-end gap-1.5 pt-2.5 border-t border-[#1E1B18]/10">
            <button onClick={() => onEdit(item)} className="admin-btn-icon p-1.5">
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onDelete(item)} className="admin-btn-danger p-1.5">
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
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Visual Archive"
        title="Studio Gallery"
        description="Multi-upload photography, categorize by interior practice, highlight featured shots, and drag cards to reorder."
      />

      {canEdit && (
        <div className="admin-card border-t-2 border-t-[#B8924A] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="admin-label mb-0">Upload Category:</span>
            <select
              value={uploadCat}
              onChange={(e) => setUploadCat(e.target.value)}
              className="px-3.5 py-2 border border-[#1E1B18]/20 bg-white text-sm"
            >
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
            <label className="admin-btn-primary">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>{uploading ? 'Uploading...' : 'Upload Multiple Images'}</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleMultiUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-3.5 py-2.5 border border-[#1E1B18]/20 bg-white text-xs font-medium uppercase tracking-[0.12em]"
          >
            <option value="all">View All (Drag Reorder)</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                Filter: {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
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
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-md">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Archive Asset</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Edit Gallery Item</h2>
              </div>
              <button onClick={() => setEditItem(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="p-6 space-y-4 text-sm bg-white">
              <input
                required
                value={editItem.title}
                onChange={(e) => setEditItem({ ...editItem, title: e.target.value })}
                placeholder="Title"
                className="admin-input"
              />
              <textarea
                rows={2}
                value={editItem.description || ''}
                onChange={(e) => setEditItem({ ...editItem, description: e.target.value })}
                placeholder="Description"
                className="admin-input"
              />
              <select
                value={editItem.category}
                onChange={(e) => setEditItem({ ...editItem, category: e.target.value })}
                className="admin-input"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editItem.isFeatured}
                  onChange={(e) => setEditItem({ ...editItem, isFeatured: e.target.checked })}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs font-medium">Featured Image</span>
              </label>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setEditItem(null)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
                  Save
                </button>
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
