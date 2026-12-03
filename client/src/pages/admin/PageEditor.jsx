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
      className={`flex items-center justify-between gap-4 p-4 admin-card border-l-2 ${
        section.isVisible
          ? 'border-l-[#B8924A]'
          : 'border-l-[#8C7E70] bg-[#EFE9E1]/55 opacity-75'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {canEdit && (
          <button
            type="button"
            {...attributes}
            {...listeners}
            className="p-1.5 text-[#7A6F64] hover:text-[#1E1B18] cursor-grab active:cursor-grabbing"
            title="Drag to reorder"
          >
            <GripVertical className="w-5 h-5" />
          </button>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="admin-badge-neutral text-[#6B5023]">
              {section.sectionType.replace(/_/g, ' ')}
            </span>
            {!section.isVisible && <span className="admin-badge-draft">Hidden</span>}
          </div>
          <p className="font-heading text-xl font-normal text-[#1E1B18] mt-1.5 truncate">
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
            className="admin-btn-icon"
          >
            {section.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        )}
        {canEdit && (
          <button
            type="button"
            onClick={() => onEdit(section)}
            className="admin-btn-primary py-2 px-3.5"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
        )}
        {canEdit && (
          <button
            type="button"
            onClick={() => onDelete(section)}
            className="admin-btn-danger"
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
    } catch {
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
    return <div className="h-64 bg-white border border-[#1E1B18]/10 animate-pulse" />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1E1B18]/15">
        <div className="flex items-start gap-3.5">
          <Link to="/admin/pages" className="admin-btn-icon mt-1" title="Back to Pages">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8924A]">
              Section Composer
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-normal text-[#1E1B18] leading-tight">
              {page.title}
            </h1>
            <p className="text-xs text-[#7A6F64] font-mono mt-1">
              /{page.slug === 'home' ? '' : page.slug}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`/preview/${page.slug}`}
            target="_blank"
            rel="noreferrer"
            className="admin-btn-outline"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>Preview Changes</span>
          </a>
          {canEdit && (
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="admin-btn-gold"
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
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5C534A]">
              Page Sections ({sections.length}) — Drag to Reorder
            </h2>
          </div>

          {sections.length === 0 ? (
            <div className="p-10 admin-card border-dashed border-[#B8924A]/50 text-center space-y-4">
              <p className="text-sm text-[#5C534A]">No sections added to this page yet.</p>
              {canEdit && (
                <button onClick={() => setAddModalOpen(true)} className="admin-btn-primary">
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
          className="lg:col-span-5 admin-card border-t-2 border-t-[#B8924A] p-6 space-y-4"
        >
          <div className="border-b border-[#1E1B18]/10 pb-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Properties</p>
            <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
              Page Settings & SEO
            </h2>
          </div>

          <div>
            <label className="admin-label">Page Title</label>
            <input
              type="text"
              value={page.title}
              onChange={(e) => setPage({ ...page, title: e.target.value })}
              className="admin-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="admin-label">URL Slug</label>
              <input
                type="text"
                disabled={page.slug === 'home'}
                value={page.slug}
                onChange={(e) => setPage({ ...page, slug: e.target.value })}
                className="admin-input font-mono disabled:bg-[#EFE9E1]/70"
              />
            </div>
            <div>
              <label className="admin-label">Status</label>
              <select
                value={page.status}
                onChange={(e) => setPage({ ...page, status: e.target.value })}
                className="admin-input"
              >
                <option value="published">Published</option>
                <option value="draft">Draft (Unpublished)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="admin-label">Description</label>
            <textarea
              rows={2}
              value={page.description || ''}
              onChange={(e) => setPage({ ...page, description: e.target.value })}
              className="admin-input"
            />
          </div>

          <div className="pt-4 border-t border-[#1E1B18]/10 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8924A]">
              SEO Metadata
            </p>
            <div>
              <label className="admin-label">Meta Title</label>
              <input
                type="text"
                value={page.seo?.metaTitle || ''}
                onChange={(e) => setPage({ ...page, seo: { ...page.seo, metaTitle: e.target.value } })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Meta Description</label>
              <textarea
                rows={2}
                value={page.seo?.metaDescription || ''}
                onChange={(e) =>
                  setPage({ ...page, seo: { ...page.seo, metaDescription: e.target.value } })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Meta Keywords</label>
              <input
                type="text"
                value={page.seo?.metaKeywords || ''}
                onChange={(e) =>
                  setPage({ ...page, seo: { ...page.seo, metaKeywords: e.target.value } })
                }
                className="admin-input"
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
            <button type="submit" disabled={saving} className="admin-btn-primary w-full">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Page & SEO</span>
            </button>
          )}
        </form>
      </div>

      {/* Add Section Catalog Modal */}
      {addModalOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-3xl max-h-[85vh]">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Module Catalog</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  Add Section to {page.title}
                </h2>
              </div>
              <button
                onClick={() => setAddModalOpen(false)}
                className="p-1.5 text-[#5C534A] hover:text-[#1E1B18] border border-transparent hover:border-[#1E1B18]/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SECTION_CATALOG.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  disabled={saving}
                  onClick={() => handleAddSection(item.type, item.label)}
                  className="text-left p-4 admin-card admin-card-hover border-l-2 border-l-[#B8924A]/60 cursor-pointer"
                >
                  <p className="font-heading text-xl font-normal text-[#1E1B18]">{item.label}</p>
                  <p className="text-xs text-[#7A6F64] mt-1 leading-relaxed">{item.desc}</p>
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
