'use client';
import { useState, useTransition, useCallback, useEffect, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import { getGisDataAction, getShapefileAction } from '@/app/actions';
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
import {
  Loader2,
  Link as LinkIcon,
  AlertCircle,
  Settings,
  Globe as GlobeIcon,
  Play,
  Pause,
  Search,
  Download,
  FileCode,
} from 'lucide-react';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import type { PolygonFeature } from './globe';
import { useTheme } from 'next-themes';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

const Globe = dynamic(() => import('./globe').then(m => m.Globe), {
  ssr: false,
  loading: () => <div className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px] bg-background/50 animate-pulse rounded-full" />,
});


type GisDataSource = {
  name: string;
  description: string;
  url: string;
  category: string;
};

type GisDataResult = {
  country: string;
  dataSources: GisDataSource[];
};

type ShapefileResult = {
  description: string;
  downloadUrl: string;
  format: string;
  source: string;
};

export type GlobeStyle = 'day' | 'dark' | 'satellite';

export function GlobeCta() {
  const [isDataPending, startDataTransition] = useTransition();
  const [isShapefilePending, startShapefileTransition] = useTransition();
  const [result, setResult] = useState<GisDataResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [clickedCountry, setClickedCountry] = useState<string | null>(null);
  const [isHovering, setHovering] = useState(false);
  const [countryPolygons, setCountryPolygons] = useState<PolygonFeature[]>([]);
  const [highlightedFeature, setHighlightedFeature] = useState<PolygonFeature | null>(null);
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [shapefileQuery, setShapefileQuery] = useState('building footprints');
  const [shapefileResult, setShapefileResult] = useState<ShapefileResult | null>(null);
  const [shapefileError, setShapefileError] = useState<string | null>(null);
  const shapefileInputRef = useRef<HTMLInputElement>(null);

  // Globe settings
  const [globeStyle, setGlobeStyle] = useState<GlobeStyle>('dark');
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (theme) {
        setGlobeStyle(theme === 'dark' ? 'dark' : 'day');
    }
  }, [theme]);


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
    setShapefileResult(null);
    setShapefileError(null);
    setSearchQuery('');
    setClickedCountry(countryName);
    setHighlightedFeature({ ...feature, fillColor: 'rgba(44, 222, 182, 0.4)', altitude: 0.015 });
    setSheetOpen(true);

    startDataTransition(async () => {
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

  const handleFetchShapefile = useCallback(() => {
    if (!clickedCountry || !shapefileQuery) return;
    setShapefileResult(null);
    setShapefileError(null);

    startShapefileTransition(async () => {
      const res = await getShapefileAction({ country: clickedCountry, dataType: shapefileQuery });
      if (res.error) {
        setShapefileError(res.error);
      } else if (res.data) {
        setShapefileResult(res.data);
      }
    });
  }, [clickedCountry, shapefileQuery]);

  const polygonsWithHighlight = useMemo(() => {
    if (!highlightedFeature) return countryPolygons;
    const featureId = highlightedFeature.properties?.ISO_A3;
    return countryPolygons.map(f =>
      f.properties?.ISO_A3 === featureId ? highlightedFeature : f
    );
  }, [countryPolygons, highlightedFeature]);

  const filteredDataSources = useMemo(() => {
    if (!result) return [];
    return result.dataSources.filter(source => 
      source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [result, searchQuery]);


  return (
    <>
      <div
        className="absolute inset-0 z-0 h-full w-full"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <Globe
          onClick={handleCountryClick}
          polygons={polygonsWithHighlight}
          globeStyle={globeStyle}
          autoRotate={autoRotate}
        />
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <div className="rounded-lg bg-background/50 px-4 py-2 text-center text-foreground backdrop-blur-sm">
            <p>Click on a country to explore open GIS data.</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="absolute bottom-4 right-4 z-10 rounded-full"
          onClick={() => setSettingsOpen(true)}
        >
          <Settings className="h-5 w-5" />
          <span className="sr-only">Globe Settings</span>
        </Button>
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
              {isDataPending && !result && (
                <SheetDescription>
                  {clickedCountry ? `Fetching data for ${clickedCountry}...` : 'Identifying location...'}
                </SheetDescription>
              )}
              {result && <SheetDescription>Showing top open data sources for {result.country}.</SheetDescription>}
            </SheetHeader>

            {/* Advanced Fetch Section */}
            <div className="my-6">
              <h3 className="font-semibold text-lg mb-3">Advanced Data Fetch</h3>
              <div className="space-y-4 rounded-lg border bg-card/50 p-4">
                 <div className="space-y-2">
                    <Label htmlFor="shapefile-query">Describe the data you need</Label>
                    <div className="flex gap-2">
                        <Input
                            id="shapefile-query"
                            ref={shapefileInputRef}
                            value={shapefileQuery}
                            onChange={(e) => setShapefileQuery(e.target.value)}
                            placeholder="e.g., building footprints"
                            disabled={isShapefilePending}
                        />
                        <Button onClick={handleFetchShapefile} disabled={isShapefilePending || !shapefileQuery}>
                            {isShapefilePending ? <Loader2 className="animate-spin" /> : <Search />}
                            <span className="sr-only sm:not-sr-only sm:ml-2">Fetch</span>
                        </Button>
                    </div>
                 </div>

                {isShapefilePending && (
                    <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <p>Searching for direct download link...</p>
                    </div>
                )}

                {shapefileError && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{shapefileError}</AlertDescription>
                    </Alert>
                )}

                {shapefileResult && (
                    <div className="space-y-3 rounded-md bg-muted/50 p-4">
                        <div className="flex items-start justify-between">
                            <h4 className="font-semibold text-foreground pr-2">{shapefileResult.source}</h4>
                            <Badge variant="secondary">{shapefileResult.format}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{shapefileResult.description}</p>
                        <Button asChild>
                            <a href={shapefileResult.downloadUrl} target="_blank" rel="noopener noreferrer">
                                <Download className="mr-2 h-4 w-4" />
                                Download File
                            </a>
                        </Button>
                    </div>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            {/* General Data Sources Section */}
            <div>
              <h3 className="font-semibold text-lg mb-4">General Data Portals</h3>
              <div className="sticky top-0 bg-background/95 py-2 backdrop-blur-sm z-10">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search datasets..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    disabled={isDataPending || !result}
                  />
                </div>
              </div>
            </div>

            <div className="py-6">
              {isDataPending && (
                <div className="flex flex-col items-center justify-center gap-4 py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="text-muted-foreground">Searching for datasets...</p>
                </div>
              )}
              {error && !isDataPending && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {result && (
                <div className="space-y-6">
                  {filteredDataSources.length > 0 ? (
                    filteredDataSources.map((source, index) => (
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
                    ))
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>No results found for "{searchQuery}".</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Settings Sheet */}
      <Sheet open={isSettingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent side="left" className="w-full sm:max-w-xs">
          <SheetHeader className="text-left">
            <SheetTitle className="text-2xl">
              Globe Settings
            </SheetTitle>
            <SheetDescription>
              Customize the appearance and behavior of the globe.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-8 py-6">
            <div className="space-y-4">
              <Label className="flex items-center gap-2 font-semibold">
                <GlobeIcon className="h-5 w-5" />
                Map Style
              </Label>
              <RadioGroup
                value={globeStyle}
                onValueChange={(value: string) => setGlobeStyle(value as GlobeStyle)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="dark" id="dark" />
                  <Label htmlFor="dark">Dark</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="day" id="day" />
                  <Label htmlFor="day">Day</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="satellite" id="satellite" />
                  <Label htmlFor="satellite">Satellite</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-4">
              <Label className="flex items-center gap-2 font-semibold">
                {autoRotate ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
                Auto-Rotation
              </Label>
              <div className="flex items-center space-x-2">
                <Switch
                  id="auto-rotate"
                  checked={autoRotate}
                  onCheckedChange={setAutoRotate}
                />
                <Label htmlFor="auto-rotate">{autoRotate ? 'Enabled' : 'Disabled'}</Label>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
