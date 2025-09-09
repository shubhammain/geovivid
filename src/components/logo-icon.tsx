/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <Image
        src="/Geovividtext.png"
        alt="GeoVivid Logo"
        fill
        sizes="100vw"
        priority
        unoptimized        // serve PNG directly, no Next optimization
        style={{ objectFit: "contain" }}
      />
    </div>
  );
}
