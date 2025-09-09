/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <img
      src="/Geovividtext.png"
      alt="GeoVivid Logo"
      className={cn("object-contain h-full w-full", className)}
    />
  );
}
