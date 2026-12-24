import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  href?: string;
}

export default function BrandLogo({ className = "", href = "/" }: BrandLogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/logo.png"
        alt="ShopAdmin logotipi"
        width={34}
        height={34}
        className="w-[34px] h-[34px] rounded-[9px] object-contain shrink-0"
      />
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
