import { ReactNode } from "react";

interface SectionCardProps {
  children: ReactNode;
  title?: string;
  titleEn?: string;
  icon?: ReactNode;
  className?: string;
}

export function SectionCard({
  children,
  title,
  titleEn,
  icon,
  className = "",
}: SectionCardProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden ${className}`}>
      {(title || icon) && (
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                {icon}
              </div>
            )}
            <div>
              {title && (
                <h2 className="font-semibold text-slate-900">{title}</h2>
              )}
              {titleEn && (
                <p className="text-xs text-slate-400">{titleEn}</p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
