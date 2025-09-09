
'use client';
import { useState, useTransition, useCallback, useEffect } from 'react';
import { GlobeWithPolygons, type PolygonFeature } from './globe';
import { getGisDataAction } from '@/app/actions';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Loader2, Link as LinkIcon, AlertCircle } from 'lucide-react';

type GisDataResult = {
  country: string;
  dataSources: {
    name: string;
    description: string;
    url: string;
    category: string;
  }[];
};

export function GlobeCta() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<GisDataResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [clickedCountry, setClickedCountry] = useState<string | null>(null);
  const [isHovering, setHovering] = useState(false);
  const [countryPolygons, setCountryPolygons] = useState<PolygonFeature[]>([]);

  useEffect(() => {
    // Fetch country polygons data
    fetch(
      'https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson'
    )
      .then(res => res.json())
      .then(data => {
         const features = data.features as PolygonFeature[];
         // Example: Highlight the US initially
         const highlighted = features.map(f => {
            if (f.properties?.ISO_A3 === 'USA') {
                return { ...f, fillColor: 'rgba(255, 255, 0, 0.4)', altitude: 0.01 };
            }
            return f;
         })
        setCountryPolygons(features)
      });
  }, []);

  const fetchCountryFromCoords = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=3&accept-language=en`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch country data');
      }
      const data = await response.json();
      return data.address?.country;
    } catch (err) {
      console.error(err);
      setError('Could not determine the country for the selected location.');
      return null;
    }
  };

  const handleGlobeClick = useCallback((lat: number, lon: number) => {
    setError(null);
    setResult(null);
    setClickedCountry(null);
    setSheetOpen(true);
    
    startTransition(async () => {
      const country = await fetchCountryFromCoords(lat, lon);
      if (country) {
        setClickedCountry(country);
        const res = await getGisDataAction({ country });
        if (res.error) {
          setError(res.error);
        } else if (res.data) {
          setResult(res.data);
        }
      } else {
         setError('Could not identify the country. Please try a different location.');
      }
    });
  }, []);

  return (
    <>
      <div 
        className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <GlobeWithPolygons onGlobeClick={handleGlobeClick} polygons={countryPolygons} />
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovering ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="rounded-lg bg-background/50 px-4 py-2 text-center text-foreground backdrop-blur-sm">
            <p>Click on the globe to explore open GIS data.</p>
          </div>
        </div>
      </div>
      <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-lg">
          <ScrollArea className="h-full pr-6">
            <SheetHeader className="text-left">
              <SheetTitle className="text-2xl">
                Open GIS Data Explorer
              </SheetTitle>
              {isPending && !result && (
                <SheetDescription>
                  {clickedCountry ? `Fetching data for ${clickedCountry}...` : 'Identifying location...'}
                </SheetDescription>
              )}
              {result && <SheetDescription>Showing top open data sources for {result.country}.</SheetDescription>}
            </SheetHeader>
            <div className="py-6">
              {isPending && (
                <div className="flex flex-col items-center justify-center gap-4 py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="text-muted-foreground">Searching for datasets...</p>
                </div>
              )}
              {error && !isPending && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {result && (
                <div className="space-y-6">
                  {result.dataSources.map((source, index) => (
                    <div key={index} className="rounded-lg border bg-card/50 p-4 transition-all hover:shadow-md">
                      <div className="flex items-start justify-between">
                         <h3 className="font-semibold text-foreground pr-2">{source.name}</h3>
                         <Badge variant="secondary" className="whitespace-nowrap flex-shrink-0">{source.category}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{source.description}</p>
                      <Button asChild size="sm" variant="link" className="px-0 mt-2">
                        <a href={source.url} target="_blank" rel="noopener noreferrer">
                          <LinkIcon className="mr-2 h-4 w-4" />
                          Visit Source
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </>
  );
}
