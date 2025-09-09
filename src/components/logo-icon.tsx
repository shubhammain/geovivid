/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      <img
        src="/Geovividtext.png"
        alt="GeoVivid Logo"
        className="h-full w-full object-contain"
        style={{ objectFit: "contain" }}
      />
    </div>
  );
}
