import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Save, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';

const LOCATIONS = [
  { key: 'header', label: 'Header Main Menu' },
  { key: 'footer_menu', label: 'Footer Menu Column' },
  { key: 'footer_services', label: 'Footer Practices / Services Column' },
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Navigation & Menu Management</h1>
          <p className="text-sm text-stone-500">
            Dynamically manage Header navigation links, dropdown sub-links, and Footer columns.
          </p>
        </div>
        {canEdit && (
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Menu</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {LOCATIONS.map((loc) => (
          <button
            key={loc.key}
            onClick={() => setActiveLoc(loc.key)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
              activeLoc === loc.key ? 'bg-[#1E1B18] text-white' : 'bg-white text-stone-600 border border-stone-200'
            }`}
          >
            {loc.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-48 bg-white rounded-xl animate-pulse border" />
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 max-w-xs">
              <label className="block text-xs font-medium text-stone-600 mb-1">Column / Menu Title</label>
              <input
                value={currentMenu.title || ''}
                onChange={(e) =>
                  setMenus((prev) => ({
                    ...prev,
                    [activeLoc]: { ...currentMenu, title: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 text-xs font-medium hover:bg-stone-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Menu Link
              </button>
            )}
          </div>

          <div className="space-y-3">
            {(currentMenu.items || []).map((item, idx) => (
              <div key={idx} className="p-4 border border-stone-200 rounded-xl bg-stone-50 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <input
                    value={item.label}
                    onChange={(e) => updateItem(idx, 'label', e.target.value)}
                    placeholder="Label"
                    className="sm:col-span-4 px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                  <input
                    value={item.url}
                    onChange={(e) => updateItem(idx, 'url', e.target.value)}
                    placeholder="/url"
                    className="sm:col-span-4 px-3 py-2 border rounded-lg bg-white text-sm font-mono"
                  />
                  <label className="sm:col-span-2 flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isVisible !== false}
                      onChange={(e) => updateItem(idx, 'isVisible', e.target.checked)}
                    />
                    Visible
                  </label>
                  <div className="sm:col-span-2 flex items-center justify-end gap-1">
                    <button type="button" onClick={() => moveItem(idx, -1)} className="p-1.5 rounded border bg-white hover:bg-stone-100"><ArrowUp className="w-3.5 h-3.5" /></button>
                    <button type="button" onClick={() => moveItem(idx, 1)} className="p-1.5 rounded border bg-white hover:bg-stone-100"><ArrowDown className="w-3.5 h-3.5" /></button>
                    <button type="button" onClick={() => removeItem(idx)} className="p-1.5 rounded border border-red-200 text-red-600 bg-white hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>

                {/* Dropdown sub-items for Header */}
                {activeLoc === 'header' && (
                  <div className="pl-6 border-l-2 border-[#C9A45C]/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider text-stone-500">Dropdown Sub-Links</span>
                      <button
                        type="button"
                        onClick={() => {
                          const children = [...(item.children || []), { label: 'Sub Link', url: '/', isVisible: true }];
                          updateItem(idx, 'children', children);
                        }}
                        className="text-xs text-[#B8924A] font-medium"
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
                          className="flex-1 px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                        <input
                          value={child.url}
                          onChange={(e) => {
                            const next = [...item.children];
                            next[cIdx] = { ...next[cIdx], url: e.target.value };
                            updateItem(idx, 'children', next);
                          }}
                          className="flex-1 px-2.5 py-1.5 border rounded bg-white text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => updateItem(idx, 'children', item.children.filter((_, i) => i !== cIdx))}
                          className="text-red-500"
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
