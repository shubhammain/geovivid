import { sectors } from '@/lib/sectors';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';

export function SectorsSection() {
  return (
    <section id="sectors" className="border-t border-border bg-muted/30 py-20 sm:py-24">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Sector-wise Solutions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide specialized GIS solutions across a wide range of industries, transforming
            data into actionable intelligence.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {sectors.map((sector) => (
            <Card
              key={sector.title}
              className="group flex flex-col overflow-hidden bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <sector.icon className="h-6 w-6 shrink-0 text-primary" />
                  <CardTitle className="text-lg text-foreground">{sector.title}</CardTitle>
                </div>
                <CardDescription className="pt-2 text-sm text-muted-foreground">
                  {sector.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
