import { useState } from 'react';
import { Upload, Loader2, X, Image as ImageIcon } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function ImagePicker({
  label = 'Image',
  value = '',
  onChange,
  folder = 'prikshita-interiors',
  allowClear = true,
}) {
  const [uploading, setUploading] = useState(false);
  const { showToast } = useToast();

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', folder);
      const { data } = await api.post('/admin/uploads/single', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange(data.data.url, data.data.publicId);
      showToast(`Image uploaded (${data.data.provider})`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-medium text-stone-600 uppercase tracking-wider">{label}</label>}
      <div className="flex items-start gap-3">
        <div className="w-20 h-20 rounded-lg border border-stone-200 bg-stone-50 overflow-hidden shrink-0 flex items-center justify-center relative">
          {value ? (
            <>
              <img src={value} alt="Preview" className="w-full h-full object-contain p-1" />
              {allowClear && (
                <button
                  type="button"
                  onClick={() => onChange('', '')}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </>
          ) : (
            <ImageIcon className="w-6 h-6 text-stone-300" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or upload below..."
            className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8924A]/40"
          />
          <label className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-white hover:bg-stone-50 cursor-pointer text-stone-700">
            {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
          </label>
        </div>
      </div>
    </div>
  );
}
