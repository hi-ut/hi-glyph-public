interface PageHeaderProps {
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
}

export function PageHeader({
  title,
  titleEn,
  description,
  descriptionEn,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
        {title}
      </h1>
      {titleEn && (
        <p className="text-sm text-slate-400 mb-3">{titleEn}</p>
      )}
      {description && (
        <p className="text-slate-600">{description}</p>
      )}
      {descriptionEn && (
        <p className="text-sm text-slate-400">{descriptionEn}</p>
      )}
    </div>
  );
}
