import { sectors } from '@/lib/sectors';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import Image from 'next/image';

export function SectorsSection() {
  return (
    <section id="sectors" className="border-t border-border bg-background py-20 sm:py-32">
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
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => (
            <Card
              key={sector.title}
              className="group flex flex-col overflow-hidden bg-secondary/30 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
            >
              <CardHeader className="pb-4">
                <div className="relative mb-4 h-40 w-full overflow-hidden rounded-md">
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={sector.aiHint}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <sector.icon className="h-8 w-8 shrink-0 text-primary" />
                  <CardTitle className="text-xl text-foreground">{sector.title}</CardTitle>
                </div>
                <CardDescription className="pt-2 text-base text-muted-foreground">
                  {sector.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-grow flex-col justify-end pt-0">
                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  {sector.details.slice(0, 4).map((detail) => (
                    <Badge key={detail} variant="secondary" className="font-normal">
                      {detail.split('–')[0].trim()}
                    </Badge>
                  ))}
                  {sector.details.length > 4 && (
                    <Badge variant="outline">+{sector.details.length - 4} more</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
