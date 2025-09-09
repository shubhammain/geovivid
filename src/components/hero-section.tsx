import { GlobeCta } from "./globe-cta";

export function HeroSection() {
  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <GlobeCta />
      </div>
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-background" />
      <div className="container relative z-20 flex flex-col items-center text-center">
        <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          GeoVivid
        </h1>
        <p
          className="mt-6 max-w-2xl animate-fade-in-up text-lg text-muted-foreground sm:text-xl"
          style={{ animationDelay: '0.4s' }}
        >
          Pioneering Geospatial Intelligence for a Sustainable Future.
        </p>
      </div>
    </section>
  );
}
