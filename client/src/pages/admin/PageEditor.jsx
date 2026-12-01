import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ArrowLeft,
  GripVertical,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  Plus,
  Save,
  Loader2,
  ExternalLink,
  X,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';
import SectionEditorModal, { SECTION_CATALOG } from './SectionEditorModal';

function SortableSectionRow({ section, canEdit, onEdit, onToggleVisibility, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section._id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between gap-4 p-4 bg-white rounded-xl border ${
        section.isVisible ? 'border-stone-200' : 'border-stone-200 bg-stone-50 opacity-70'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {canEdit && (
          <button
            type="button"
            {...attributes}
            {...listeners}
            className="p-1.5 text-stone-400 hover:text-stone-700 cursor-grab active:cursor-grabbing"
            title="Drag to reorder"
          >
            <GripVertical className="w-5 h-5" />
          </button>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#EFE9E1] text-[#6B5023] font-semibold">
              {section.sectionType.replace(/_/g, ' ')}
            </span>
            {!section.isVisible && (
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-stone-200 text-stone-600">
                Hidden
              </span>
            )}
          </div>
          <p className="font-medium text-stone-900 mt-1 truncate">
            {section.adminLabel || section.content?.heading || section.content?.headingLine1 || section.sectionType}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {canEdit && (
          <button
            type="button"
            onClick={() => onToggleVisibility(section)}
            title={section.isVisible ? 'Hide section' : 'Show section'}
            className="p-2 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer"
          >
            {section.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        )}
        {canEdit && (
          <button
            type="button"
            onClick={() => onEdit(section)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1B18] text-white text-xs font-medium hover:bg-[#B8924A] transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
        )}
        {canEdit && (
          <button
            type="button"
            onClick={() => onDelete(section)}
            className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function PageEditor() {
  const { id } = useParams();
  const { canEdit } = useAuth();
  const { showToast } = useToast();

  const [page, setPage] = useState(null);
  const [sections, setSections] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingSection, setEditingSection] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [pageRes, catRes] = await Promise.all([
        api.get(`/admin/pages/${id}`),
        api.get('/admin/categories'),
      ]);
      setPage(pageRes.data.data.page);
      setSections(pageRes.data.data.sections || []);
      setCategories(catRes.data.data || []);
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to load page', 'error');
    } finally {
      setLoading(false);
    }
  }, [id, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSavePageMeta = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put(`/admin/pages/${id}`, {
        title: page.title,
        slug: page.slug,
        description: page.description,
        status: page.status,
        seo: page.seo,
      });
      setPage(data.data);
      showToast('Page settings & SEO saved');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save page settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sections.findIndex((s) => s._id === active.id);
    const newIndex = sections.findIndex((s) => s._id === over.id);
    const reordered = arrayMove(sections, oldIndex, newIndex);
    setSections(reordered);

    try {
      await api.put(`/admin/pages/${id}/sections/reorder`, {
        orderedIds: reordered.map((s) => s._id),
      });
      showToast('Section order updated on live site');
    } catch (err) {
      showToast('Failed to save section order', 'error');
      loadData();
    }
  };

  const handleToggleVisibility = async (section) => {
    try {
      const { data } = await api.put(`/admin/sections/${section._id}`, {
        isVisible: !section.isVisible,
      });
      setSections((prev) => prev.map((s) => (s._id === section._id ? data.data : s)));
      showToast(data.data.isVisible ? 'Section shown on website' : 'Section hidden from website');
    } catch {
      showToast('Failed to toggle visibility', 'error');
    }
  };

  const handleSaveSection = async (sectionId, payload) => {
    setSaving(true);
    try {
      const { data } = await api.put(`/admin/sections/${sectionId}`, payload);
      setSections((prev) => prev.map((s) => (s._id === sectionId ? data.data : s)));
      setEditingSection(null);
      showToast('Section updated');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update section', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSection = async (sectionType, label) => {
    setSaving(true);
    try {
      const defaultContent =
        sectionType === 'hero'
          ? { headingLine1: 'CRAFTED', headingLine2: 'FOR', headingLine3: 'LIFE.', subtitle: 'Tailored interior environments.', primaryCtaLabel: 'GET IN TOUCH', primaryCtaLink: '/contact' }
          : sectionType === 'marquee_banner'
          ? { text: 'PRIKSHITA INTERIORS' }
          : { eyebrow: 'NEW SECTION', heading: label.toUpperCase(), subtitle: 'Edit this section content from the Page Editor.' };

      const { data } = await api.post(`/admin/pages/${id}/sections`, {
        sectionType,
        adminLabel: label,
        isVisible: true,
        content: defaultContent,
        images: [],
        config: {},
      });
      setSections((prev) => [...prev, data.data]);
      setAddModalOpen(false);
      setEditingSection(data.data);
      showToast('Section added');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add section', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSection = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/sections/${deleteTarget._id}`);
      setSections((prev) => prev.filter((s) => s._id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast('Section deleted');
    } catch {
      showToast('Failed to delete section', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !page) {
    return <div className="h-64 bg-white rounded-xl animate-pulse border border-stone-200" />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/pages"
            className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-50"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-stone-900">Edit Page: {page.title}</h1>
            <p className="text-xs text-stone-500 font-mono">/{page.slug === 'home' ? '' : page.slug}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`/preview/${page.slug}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 bg-white text-xs font-medium hover:bg-stone-50"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Preview Changes</span>
          </a>
          {canEdit && (
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B8924A] text-[#171411] text-xs font-semibold uppercase tracking-wider hover:bg-[#C9A45C] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Section</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Drag-and-Drop Page Sections */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-700">
              Page Sections ({sections.length}) — Drag to Reorder
            </h2>
          </div>

          {sections.length === 0 ? (
            <div className="p-10 bg-white rounded-xl border border-dashed border-stone-300 text-center space-y-3">
              <p className="text-sm text-stone-500">No sections added to this page yet.</p>
              {canEdit && (
                <button
                  onClick={() => setAddModalOpen(true)}
                  className="px-4 py-2 rounded-lg bg-[#1E1B18] text-white text-xs"
                >
                  + Add Your First Section
                </button>
              )}
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={sections.map((s) => s._id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {sections.map((sec) => (
                    <SortableSectionRow
                      key={sec._id}
                      section={sec}
                      canEdit={canEdit}
                      onEdit={setEditingSection}
                      onToggleVisibility={handleToggleVisibility}
                      onDelete={setDeleteTarget}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>

        {/* Right: Page Metadata & SEO Settings */}
        <form
          onSubmit={handleSavePageMeta}
          className="lg:col-span-5 bg-white rounded-xl border border-stone-200 p-6 space-y-4"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-700 border-b border-stone-100 pb-3">
            Page Properties & SEO
          </h2>

          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Page Title</label>
            <input
              type="text"
              value={page.title}
              onChange={(e) => setPage({ ...page, title: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">URL Slug</label>
              <input
                type="text"
                disabled={page.slug === 'home'}
                value={page.slug}
                onChange={(e) => setPage({ ...page, slug: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm font-mono disabled:bg-stone-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Status</label>
              <select
                value={page.status}
                onChange={(e) => setPage({ ...page, status: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft (Unpublished)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Description</label>
            <textarea
              rows={2}
              value={page.description || ''}
              onChange={(e) => setPage({ ...page, description: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
            />
          </div>

          <div className="pt-3 border-t border-stone-100 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8924A]">
              SEO Metadata
            </p>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Meta Title</label>
              <input
                type="text"
                value={page.seo?.metaTitle || ''}
                onChange={(e) => setPage({ ...page, seo: { ...page.seo, metaTitle: e.target.value } })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Meta Description</label>
              <textarea
                rows={2}
                value={page.seo?.metaDescription || ''}
                onChange={(e) =>
                  setPage({ ...page, seo: { ...page.seo, metaDescription: e.target.value } })
                }
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Meta Keywords</label>
              <input
                type="text"
                value={page.seo?.metaKeywords || ''}
                onChange={(e) =>
                  setPage({ ...page, seo: { ...page.seo, metaKeywords: e.target.value } })
                }
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
            </div>
            <ImagePicker
              label="OpenGraph Social Image"
              value={page.seo?.ogImage || ''}
              onChange={(url) => setPage({ ...page, seo: { ...page.seo, ogImage: url } })}
              folder="seo"
            />
          </div>

          {canEdit && (
            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Page & SEO</span>
            </button>
          )}
        </form>
      </div>

      {/* Add Section Catalog Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Add Section to {page.title}</h2>
              <button onClick={() => setAddModalOpen(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SECTION_CATALOG.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  disabled={saving}
                  onClick={() => handleAddSection(item.type, item.label)}
                  className="text-left p-4 rounded-xl border border-stone-200 hover:border-[#B8924A] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <p className="font-semibold text-sm text-stone-900">{item.label}</p>
                  <p className="text-xs text-stone-500 mt-1">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Structured Section Editor */}
      {editingSection && (
        <SectionEditorModal
          section={editingSection}
          categories={categories}
          saving={saving}
          onClose={() => setEditingSection(null)}
          onSave={handleSaveSection}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove Section"
        message={`Remove "${deleteTarget?.adminLabel || deleteTarget?.sectionType}" from this page?`}
        confirmLabel="Remove"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDeleteSection}
      />
    </div>
  );
}
