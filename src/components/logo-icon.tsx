/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <img
      src="/Geovividtext.png"
      alt="GeoVivid Logo"
      className={cn("h-auto w-full", className)}
    />
  );
}
