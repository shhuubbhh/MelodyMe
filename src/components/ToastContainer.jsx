import React from 'react';
import { AlertCircle, CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const STYLE_MAP = {
  success: {
    border: 'border-emerald-200 bg-white',
    iconBg: 'bg-emerald-50 text-emerald-600',
    icon: CheckCircle2,
  },
  error: {
    border: 'border-rose-200 bg-white',
    iconBg: 'bg-rose-50 text-rose-600',
    icon: AlertCircle,
  },
  warning: {
    border: 'border-amber-200 bg-white',
    iconBg: 'bg-amber-50 text-amber-600',
    icon: Sparkles,
  },
  info: {
    border: 'border-violet-200 bg-white',
    iconBg: 'bg-violet-50 text-violet-600',
    icon: Info,
  },
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none">
      {toasts.map((toast) => {
        const cfg = STYLE_MAP[toast.variant] || STYLE_MAP.info;
        const Icon = cfg.icon;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-xl shadow-violet-950/10 ${cfg.border} transition-all duration-300`}
          >
            <div className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${cfg.iconBg}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              {toast.title && <p className="text-sm font-semibold text-[#13112B]">{toast.title}</p>}
              {toast.message && <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{toast.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Close notification"
              className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

