'use client';
import Link from 'next/link';
import { LogoIcon } from './logo-icon';
import { Button } from './ui/button';
import { ContactDialog } from './contact-dialog';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-3">
          <LogoIcon className="h-8" />
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-1 md:space-x-2">
          <Button asChild variant="ghost">
            <a href="#about">About</a>
          </Button>
          <Button asChild variant="ghost">
            <a href="#sectors">Sectors</a>
          </Button>
          <Button asChild variant="ghost">
            <a href="#solutions-tool">Solutions AI</a>
          </Button>
          <ContactDialog />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
