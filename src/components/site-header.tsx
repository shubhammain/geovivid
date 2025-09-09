import Link from 'next/link';
import { LogoIcon } from './logo-icon';
import { Button } from './ui/button';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-3">
          <LogoIcon className="h-6 w-6" />
          <span className="font-bold text-lg tracking-tighter">
            GeoVivid<span className="text-primary">.</span>Solutions
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild>
            <a href="#solutions-tool">Solutions Tool</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
