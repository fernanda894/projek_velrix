import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useMarket } from '../context/MarketContext';

export default function Toast() {
  const { toast } = useMarket();
  if (!toast) return null;

  const icon =
    toast.tone === 'success' ? (
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
    ) : toast.tone === 'error' ? (
      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
    ) : (
      <Info className="w-4 h-4 text-brand-300 shrink-0" />
    );

  return (
    <div className="fixed bottom-6 right-6 z-[60] max-w-sm animate-fade-in">
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-sm shadow-xl border border-white/10">
        {icon}
        <span className="leading-snug">{toast.message}</span>
      </div>
    </div>
  );
}
