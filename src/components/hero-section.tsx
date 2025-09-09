import { ArrowDown } from "lucide-react";
import { LogoIcon } from "./logo-icon";

export function HeroSection() {
  return (
    <section className="relative flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 animate-pulse" style={{ animationDuration: '10s' }}/>
      <div className="container z-10 flex flex-col items-center text-center">
        <LogoIcon className="h-24 w-24 text-primary animate-fade-in-up" />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          GeoVivid.Solutions
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Pioneering Geospatial Intelligence for a Sustainable Future.
        </p>
        <a href="#sectors" aria-label="Scroll to sectors" className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="h-12 w-12 rounded-full border border-primary/50 flex items-center justify-center animate-bounce">
            <ArrowDown className="h-6 w-6 text-primary" />
          </div>
        </a>
      </div>
    </section>
  );
}
