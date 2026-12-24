import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  href?: string;
}

export default function BrandLogo({ className = "", href = "/" }: BrandLogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-[9px] bg-[#13A89E] flex items-center justify-center shrink-0"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="8" height="7" rx="1.8" fill="#FFFFFF" />
          <rect x="13" y="4" width="8" height="7" rx="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="3" y="13" width="8" height="7" rx="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="13" y="13" width="8" height="7" rx="1.8" fill="#FFFFFF" />
        </svg>
      </span>
      <span className="text-[17px] font-bold tracking-[-0.02em] text-[#172B3A]">
        Shop<span className="text-[#13A89E]">Admin</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus-visible:rounded-lg" aria-label="ShopAdmin bosh sahifa">
      {content}
    </Link>
  );
}
