import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Save, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

const LOCATIONS = [
  { key: 'header', label: 'Header Main Menu' },
  { key: 'footer_menu', label: 'Footer Menu Column' },
  { key: 'footer_services', label: 'Footer Practices / Services' },
];

export default function NavigationManager() {
  const { canEdit } = useAuth();
  const { refreshSite } = useSite();
  const { showToast } = useToast();

  const [menus, setMenus] = useState({});
  const [activeLoc, setActiveLoc] = useState('header');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/navigation');
      const map = {};
      for (const m of data.data || []) map[m.location] = m;
      setMenus(map);
    } catch {
      showToast('Failed to load navigation menus', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const currentMenu = menus[activeLoc] || { location: activeLoc, title: activeLoc, items: [] };

  const setItems = (items) => {
    setMenus((prev) => ({
      ...prev,
      [activeLoc]: { ...currentMenu, items },
    }));
  };

  const addItem = () => {
    setItems([
      ...(currentMenu.items || []),
      { label: 'NEW LINK', url: '/', isVisible: true, isExternal: false, children: [] },
    ]);
  };

  const moveItem = (idx, dir) => {
    const arr = [...(currentMenu.items || [])];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    setItems(arr);
  };

  const updateItem = (idx, key, val) => {
    const arr = [...(currentMenu.items || [])];
    arr[idx] = { ...arr[idx], [key]: val };
    setItems(arr);
  };

  const removeItem = (idx) => {
    setItems((currentMenu.items || []).filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put(`/admin/navigation/${activeLoc}`, {
        title: currentMenu.title,
        items: currentMenu.items,
      });
      await refreshSite();
      showToast('Navigation menu saved & live');
    } catch {
      showToast('Failed to save navigation', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Site Wayfinding"
        title="Navigation & Footer Menus"
        description="Configure header links, nested practice dropdowns, and structured footer columns."
        actions={
          canEdit && (
            <button onClick={handleSave} disabled={saving} className="admin-btn-primary">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Menu</span>
            </button>
          )
        }
      />

      <div className="flex flex-wrap gap-2">
        {LOCATIONS.map((loc) => (
          <button
            key={loc.key}
            onClick={() => setActiveLoc(loc.key)}
            className={activeLoc === loc.key ? 'admin-btn-primary' : 'admin-btn-outline'}
          >
            {loc.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-48 bg-white border border-[#1E1B18]/10 animate-pulse" />
      ) : (
        <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1E1B18]/10 pb-5">
            <div className="flex-1 max-w-xs">
              <label className="admin-label">Column / Menu Title</label>
              <input
                value={currentMenu.title || ''}
                onChange={(e) =>
                  setMenus((prev) => ({
                    ...prev,
                    [activeLoc]: { ...currentMenu, title: e.target.value },
                  }))
                }
                className="admin-input"
              />
            </div>
            {canEdit && (
              <button type="button" onClick={addItem} className="admin-btn-outline">
                <Plus className="w-4 h-4 text-[#B8924A]" /> Add Menu Link
              </button>
            )}
          </div>

          <div className="space-y-3.5">
            {(currentMenu.items || []).map((item, idx) => (
              <div key={idx} className="p-4 border border-[#1E1B18]/15 bg-[#FAF8F5] space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <input
                    value={item.label}
                    onChange={(e) => updateItem(idx, 'label', e.target.value)}
                    placeholder="Label"
                    className="sm:col-span-4 px-3 py-2 border bg-white text-sm"
                  />
                  <input
                    value={item.url}
                    onChange={(e) => updateItem(idx, 'url', e.target.value)}
                    placeholder="/url"
                    className="sm:col-span-4 px-3 py-2 border bg-white text-sm font-mono"
                  />
                  <label className="sm:col-span-2 flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isVisible !== false}
                      onChange={(e) => updateItem(idx, 'isVisible', e.target.checked)}
                      className="accent-[#B8924A]"
                    />
                    Visible
                  </label>
                  <div className="sm:col-span-2 flex items-center justify-end gap-1.5">
                    <button type="button" onClick={() => moveItem(idx, -1)} className="admin-btn-icon p-1.5">
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => moveItem(idx, 1)} className="admin-btn-icon p-1.5">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => removeItem(idx)} className="admin-btn-danger p-1.5">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {activeLoc === 'header' && (
                  <div className="pl-5 border-l-2 border-[#B8924A]/50 space-y-2.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#5C534A] font-medium">
                        Dropdown Sub-Links
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const children = [
                            ...(item.children || []),
                            { label: 'Sub Link', url: '/', isVisible: true },
                          ];
                          updateItem(idx, 'children', children);
                        }}
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
                      >
                        + Add Sub-Link
                      </button>
                    </div>
                    {(item.children || []).map((child, cIdx) => (
                      <div key={cIdx} className="flex gap-2 items-center">
                        <input
                          value={child.label}
                          onChange={(e) => {
                            const next = [...item.children];
                            next[cIdx] = { ...next[cIdx], label: e.target.value };
                            updateItem(idx, 'children', next);
                          }}
                          className="flex-1 px-3 py-1.5 border bg-white text-xs"
                        />
                        <input
                          value={child.url}
                          onChange={(e) => {
                            const next = [...item.children];
                            next[cIdx] = { ...next[cIdx], url: e.target.value };
                            updateItem(idx, 'children', next);
                          }}
                          className="flex-1 px-3 py-1.5 border bg-white text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateItem(
                              idx,
                              'children',
                              item.children.filter((_, i) => i !== cIdx)
                            )
                          }
                          className="admin-btn-danger p-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
