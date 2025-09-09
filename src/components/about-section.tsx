import Image from 'next/image';

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-24">
      <div className="container max-w-screen-lg">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="relative h-80 w-full md:h-full">
            <Image
              src="https://picsum.photos/seed/team-collaborating/800/600"
              alt="GeoVivid team collaborating"
              fill
              className="rounded-lg object-cover"
              data-ai-hint="team collaboration"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About GeoVivid
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              GeoVivid is a pioneering force in the geospatial intelligence industry, dedicated to transforming complex location-based data into clear, actionable insights. Our mission is to empower organizations across various sectors to make smarter, data-driven decisions for a sustainable and efficient future.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              With a team of expert GIS analysts, data scientists, and software engineers, we build cutting-edge solutions that tackle real-world challenges—from urban planning and environmental protection to logistics and defense.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
