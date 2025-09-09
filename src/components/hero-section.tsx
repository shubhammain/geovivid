import { GlobeCta } from "./globe-cta";

export function HeroSection() {
  return (
    <section className="relative flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-background">
      <div className="container relative z-10 flex flex-col items-center text-center">
        <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          GeoVivid
        </h1>
        <p
          className="mt-6 max-w-2xl animate-fade-in-up text-lg text-muted-foreground sm:text-xl"
          style={{ animationDelay: '0.4s' }}
        >
          Pioneering Geospatial Intelligence for a Sustainable Future. Click the globe to explore open GIS data.
        </p>
      </div>
      {/* GlobeCta handles its own positioning now */}
      <GlobeCta />
    </section>
  );
}
