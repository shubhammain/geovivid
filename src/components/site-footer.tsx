import { LogoIcon } from "./logo-icon";

export function SiteFooter() {
  const currentYear = 2024;
  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex w-full flex-col items-center gap-4 px-8 text-center md:flex-row md:justify-center md:px-0">
          <div className="h-6 w-auto flex-shrink-0">
            <LogoIcon />
          </div>
          <p className="text-sm leading-loose text-muted-foreground">
            &copy; {currentYear} Geovivid Solutions Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
