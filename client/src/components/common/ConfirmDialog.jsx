import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = true,
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#171411]/70 backdrop-blur-[2px] p-4">
      <div className="bg-[#FAF8F5] text-[#1E1B18] rounded-none shadow-2xl max-w-md w-full border border-[#B8924A]/40">
        <div className="px-6 py-4 bg-white border-b border-[#1E1B18]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-none flex items-center justify-center shrink-0 border ${
                danger
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : 'bg-[#EFE9E1] text-[#8A5A12] border-[#B8924A]/40'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h3 className="font-heading text-2xl font-normal text-[#1E1B18]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 text-[#5C534A] hover:text-[#1E1B18] border border-transparent hover:border-[#1E1B18]/15"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-[#5C534A] leading-relaxed mb-6">{message}</p>
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={onCancel}
              className="admin-btn-outline"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={onConfirm}
              className={`px-5 py-2.5 rounded-none text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors cursor-pointer ${
                danger
                  ? 'bg-red-700 hover:bg-red-800 disabled:bg-red-400'
                  : 'bg-[#1E1B18] hover:bg-[#B8924A] hover:text-[#171411] disabled:opacity-50'
              }`}
            >
              {loading ? 'Processing...' : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
