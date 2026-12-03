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
      {label && <label className="admin-label mb-1">{label}</label>}
      <div className="flex items-start gap-3">
        <div className="w-24 h-24 rounded-none border border-[#1E1B18]/20 bg-[#EFE9E1]/50 overflow-hidden shrink-0 flex items-center justify-center relative">
          {value ? (
            <>
              <img src={value} alt="Preview" className="w-full h-full object-contain p-1" />
              {allowClear && (
                <button
                  type="button"
                  onClick={() => onChange('', '')}
                  className="absolute top-1 right-1 w-5 h-5 rounded-none bg-[#171411]/85 text-[#FAF8F5] flex items-center justify-center hover:bg-red-700 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </>
          ) : (
            <ImageIcon className="w-6 h-6 text-[#8C7E70]/60" />
          )}
        </div>
        <div className="flex-1 space-y-2.5 min-w-0">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or upload below..."
            className="admin-input"
          />
          <label className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] rounded-none border border-[#1E1B18]/20 bg-white hover:border-[#B8924A] hover:bg-[#FAF8F5] cursor-pointer text-[#1E1B18] transition-colors">
            {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B8924A]" /> : <Upload className="w-3.5 h-3.5 text-[#B8924A]" />}
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
          </label>
        </div>
      </div>
    </div>
  );
}
