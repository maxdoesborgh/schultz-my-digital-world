import React from "react";

interface PillButtonProps {
  label: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  form?: string;
  size?: "large" | "compact";
  surface?: "light" | "dark" | "mint";
  className?: string;
  onClick?: () => void;
}

export function PillButton({
  label,
  href,
  type = "button",
  form,
  size = "large",
  surface = "light",
  className = "",
  onClick,
}: PillButtonProps) {
  const sizeClasses =
    size === "large"
      ? "px-9 py-5 sm:px-12 sm:py-6 text-2xl md:text-[32px] leading-none tracking-[0.07em]"
      : "px-7 py-3.5 text-lg md:text-xl leading-none tracking-[0.07em]";

  const surfaceClasses =
    surface === "dark"
      ? "border-white text-white hover:bg-white hover:text-black focus-visible:ring-white focus-visible:ring-offset-black"
      : surface === "mint"
        ? "border-black text-black hover:bg-black hover:text-[#7EEBAA] focus-visible:ring-black focus-visible:ring-offset-[#7EEBAA]"
        : "border-black text-black hover:bg-black hover:text-[#DDDDDD] focus-visible:ring-black focus-visible:ring-offset-white";

  const sharedClasses = `inline-flex items-center justify-center rounded-[36px] border-2 font-light uppercase transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${sizeClasses} ${surfaceClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={sharedClasses}>
        {label}
      </a>
    );
  }

  return (
    <button type={type} form={form} onClick={onClick} className={sharedClasses}>
      {label}
    </button>
  );
}
