import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  background?: "white" | "gray" | "gradient" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
}

export default function Section({
  id,
  children,
  className = "",
  background = "white",
  size = "lg",
}: SectionProps) {
  const bgClasses = {
    white: "bg-white",
    gray: "bg-slate-50",
    gradient: "bg-gradient-to-br from-slate-50 via-white to-indigo-50/30",
    dark: "bg-slate-900 text-white",
  };

  const sizeClasses = {
    sm: "py-12 lg:py-16",
    md: "py-16 lg:py-20",
    lg: "py-20 lg:py-28",
    xl: "py-24 lg:py-32",
  };

  return (
    <section
      id={id}
      className={`${bgClasses[background]} ${sizeClasses[size]} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

// Section Header component for consistent styling
interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`${align === "center" ? "text-center" : ""} mb-12 lg:mb-16`}
    >
      {badge && (
        <span
          className={`inline-block px-4 py-1.5 text-sm font-medium rounded-full mb-4 ${
            dark
              ? "bg-white/10 text-white/80"
              : "bg-indigo-50 text-indigo-600"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg lg:text-xl max-w-3xl ${
            align === "center" ? "mx-auto" : ""
          } ${dark ? "text-slate-300" : "text-slate-600"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
