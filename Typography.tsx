import React from "react";

interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
}

export function Heading({ level, children, className = "" }: HeadingProps) {
  const baseClass = "font-bold tracking-wide";
  const sizeClasses = {
    1: "text-4xl leading-tight",
    2: "text-3xl leading-snug",
    3: "text-2xl leading-snug",
    4: "text-xl leading-snug",
    5: "text-lg leading-snug",
    6: "text-base leading-snug",
  };

  const Tag = `h${level}` as const;
  const style = { fontFamily: "'Playfair Display', serif" };

  return (
    <Tag className={`${baseClass} ${sizeClasses[level]} ${className}`} style={style}>
      {children}
    </Tag>
  );
}

interface DisplayTextProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
}

const sizeMap = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
};

export function DisplayText({ children, className = "", size = "base" }: DisplayTextProps) {
  const style = { fontFamily: "'Playfair Display', serif" };
  return (
    <span className={`font-bold ${sizeMap[size]} ${className}`} style={style}>
      {children}
    </span>
  );
}
