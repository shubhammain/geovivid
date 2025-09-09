import { Globe } from "./globe";

export function HeroSection() {
  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
         <Globe />
      </div>
       <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-background" />
      <div className="container z-20 flex flex-col items-center text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl animate-fade-in-up">
          GeoVivid.Solutions
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Pioneering Geospatial Intelligence for a Sustainable Future.
        </p>
      </div>
    </section>
  );
}
