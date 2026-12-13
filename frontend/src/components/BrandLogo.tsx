interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-[#F5F2EA]" : "text-[#242923]";
  const primaryLeaf = isLight ? "#F5F2EA" : "#315747";
  const accentLeaf = "#C4775B";

  const dims =
    size === "lg"
      ? { icon: 38, text: "text-2xl tracking-[0.18em]" }
      : size === "sm"
      ? { icon: 26, text: "text-lg tracking-[0.16em]" }
      : { icon: 32, text: "text-xl tracking-[0.17em]" };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left structural V-leaf */}
        <path
          d="M7 11C14.5 11.5 20.5 18.5 21.5 31.5C21.6 33 21.6 34.4 21.5 36C14 31.5 8.2 23 7 11Z"
          fill={primaryLeaf}
        />
        {/* Right terracotta accent leaf */}
        <path
          d="M36.5 9C29.5 10.2 24.5 16.4 23.8 27.6C29.8 24.4 34.8 18 36.5 9Z"
          fill={accentLeaf}
        />
        {/* Delicate lower botanical sprig */}
        <path
          d="M23.5 36.5C24.5 30.8 28.8 26.2 35.2 24.4C33.4 30.2 29.1 34.6 23.5 36.5Z"
          fill={primaryLeaf}
          fillOpacity={isLight ? 0.85 : 0.9}
        />
      </svg>
      <span className={`font-serif font-semibold ${dims.text} ${textColor}`}>
        VELORA
      </span>
    </div>
  );
}
