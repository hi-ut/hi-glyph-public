import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "full";
}

export function PageContainer({ children, size = "md" }: PageContainerProps) {
  const sizeClasses = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-5xl",
    full: "max-w-full",
  };

  return (
    <div className={`${sizeClasses[size]} mx-auto px-4 py-8 sm:py-12`}>
      {children}
    </div>
  );
}
