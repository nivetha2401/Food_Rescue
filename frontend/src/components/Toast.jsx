import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';

export default function Toast() {
  const { toast, dismissToast } = useFoodRescue();

  if (!toast) return null;

  const isInfo = toast.type === 'info';
  const isError = toast.type === 'error';

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm text-white shadow-xl ${
        isError ? 'border-rose-400 bg-rose-950' : 'border-stone-200 bg-slate-900'
      }`}
    >
      {isError ? (
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
      ) : isInfo ? (
        <Info className="h-4 w-4 shrink-0 text-amber-400" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
      )}
      <span className="flex-1 leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={dismissToast}
        className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
