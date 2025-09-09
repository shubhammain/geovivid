import { cn } from "@/lib/utils";
import Image from "next/image";
import Logo from '../../public/logo.png';

export function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src={Logo}
      alt="GeoVivid Solutions Logo"
      className={cn("w-auto", className)}
      priority
    />
  );
}
