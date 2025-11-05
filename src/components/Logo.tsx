import { Sparkles } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl"
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <Sparkles className={`${size === "sm" ? "w-5 h-5" : size === "md" ? "w-7 h-7" : "w-10 h-10"} text-primary`} fill="#e8b4b8" />
      </div>
      <span className={`${sizeClasses[size]} font-serif bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] bg-clip-text text-transparent font-semibold tracking-tight`}>
        TERANGA BEAUTY
      </span>
    </div>
  );
}
