'use client';
import { useState, useTransition, useCallback, useEffect, useMemo } from 'react';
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
  const [highlightedFeature, setHighlightedFeature] = useState<PolygonFeature | null>(null);


  useEffect(() => {
    fetch(
      'https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson'
    )
      .then(res => res.json())
      .then(data => {
         const features = data.features as PolygonFeature[];
        setCountryPolygons(features);
      });
  }, []);

  const handleCountryClick = useCallback((feature: PolygonFeature) => {
    const countryName = feature.properties?.ADMIN;
    setError(null);
    setResult(null);
    setClickedCountry(countryName);
    setHighlightedFeature({ ...feature, fillColor: 'rgba(44, 222, 182, 0.4)', altitude: 0.015 });
    setSheetOpen(true);
    
    startTransition(async () => {
      if (countryName) {
        const res = await getGisDataAction({ country: countryName });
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

  const polygonsWithHighlight = useMemo(() => {
     if (!highlightedFeature) return countryPolygons;
     const featureId = highlightedFeature.properties?.ISO_A3;
     return countryPolygons.map(f => 
       f.properties?.ISO_A3 === featureId ? highlightedFeature : f
     );
  }, [countryPolygons, highlightedFeature]);


  return (
    <>
      <div 
        className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px] cursor-pointer"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <GlobeWithPolygons 
            onClick={handleCountryClick}
            polygons={polygonsWithHighlight} 
        />
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovering ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="rounded-lg bg-background/50 px-4 py-2 text-center text-foreground backdrop-blur-sm">
            <p>Click on a country to explore open GIS data.</p>
          </div>
        </div>
      </div>
      <Sheet open={isSheetOpen} onOpenChange={(isOpen) => {
          setSheetOpen(isOpen);
          if (!isOpen) {
            setHighlightedFeature(null);
          }
      }}>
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
