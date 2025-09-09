/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <img
        src="/GVNEWTEXT.svg"      // exact SVG, served as-is from /public
        alt="GeoVivid Logo"
        className="block h-auto w-auto"
        loading="eager"
        decoding="sync"
      />
    </div>
  );
}
