import { cn } from "@/lib/utils";
import Image from "next/image";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <Image
        src="/logo.png"
        alt="GeoVivid Logo"
        width={140}
        height={40}
        className="h-full w-auto object-contain"
        priority
      />
    </div>
  );
}
