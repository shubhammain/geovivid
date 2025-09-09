import { cn } from "@/lib/utils";
import Image from "next/image";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src="https://placehold.co/200x50/1A4D2E/FFFFFF?text=GeoVivid&font=spacemono"
      alt="GeoVivid Solutions Logo"
      width={200}
      height={50}
      className={cn("w-auto", className)}
      priority
    />
  );
}
