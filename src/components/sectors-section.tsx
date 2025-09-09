import { sectors } from '@/lib/sectors';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function SectorsSection() {
  return (
    <section id="sectors" className="py-20 sm:py-32 border-t border-border">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">Sector-wise Solutions</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide specialized GIS solutions across a wide range of industries, transforming data into actionable intelligence.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => (
            <Card key={sector.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 bg-card/50">
              <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
                <div className="rounded-lg bg-primary/10 p-3 text-primary ring-1 ring-inset ring-primary/20">
                  <sector.icon className="h-8 w-8" />
                </div>
                <div>
                  <CardTitle className="text-xl">{sector.title}</CardTitle>
                  <CardDescription className="mt-1 text-base">{sector.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow pt-0">
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {sector.details.slice(0, 4).map((detail) => (
                    <Badge key={detail} variant="secondary" className="font-normal">{detail.split('–')[0].trim()}</Badge>
                  ))}
                   {sector.details.length > 4 && <Badge variant="outline">+{sector.details.length - 4} more</Badge>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
