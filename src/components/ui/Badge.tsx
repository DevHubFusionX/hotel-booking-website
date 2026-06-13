import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "dark" | "light";
  className?: string;
}

export default function Badge({ children, variant = "gold", className }: BadgeProps) {
  const variants = {
    gold: "bg-amber-100 text-amber-800 border border-amber-200",
    dark: "bg-stone-900 text-white",
    light: "bg-white/10 text-white border border-white/20 backdrop-blur-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[10px] font-semibold tracking-widest uppercase rounded-full",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
