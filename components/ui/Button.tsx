"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { ButtonVariant, ButtonSize } from "@/lib/types";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  as?: "button" | "a";
  href?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1A7F5A] text-white border border-[#1A7F5A] hover:bg-[#166347] hover:border-[#166347]",
  outline:
    "bg-transparent text-[#1C1C1A] border border-[rgba(0,0,0,0.2)] hover:border-[rgba(0,0,0,0.4)]",
  ghost:
    "bg-transparent text-[#6B7280] border border-transparent hover:text-[#1C1C1A]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-[8px] font-[var(--font-inter)] font-medium transition-all duration-[400ms] cubic-bezier(0.22,1,0.36,1) cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A7F5A] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

    const combinedClass = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    return (
      <button ref={ref} className={combinedClass} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
