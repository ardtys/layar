interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "amber" | "muted";
  className?: string;
}

const variantStyles = {
  default: "bg-[rgba(0,0,0,0.05)] text-[#6B7280]",
  accent: "bg-[rgba(26,127,90,0.1)] text-[#1A7F5A]",
  amber: "bg-[rgba(193,125,60,0.1)] text-[#C17D3C]",
  muted: "bg-[rgba(0,0,0,0.04)] text-[#9CA3AF]",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[6px] text-xs font-medium tracking-wide ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
