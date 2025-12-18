import { ReactNode } from "react";

interface InfoRowProps {
  label: string;
  labelEn?: string;
  value: ReactNode;
}

export function InfoRow({ label, labelEn, value }: InfoRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-slate-100 last:border-b-0">
      <div className="sm:w-40 mb-1 sm:mb-0">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        {labelEn && (
          <span className="text-xs text-slate-400 ml-1">({labelEn})</span>
        )}
      </div>
      <div className="text-slate-900">{value}</div>
    </div>
  );
}
