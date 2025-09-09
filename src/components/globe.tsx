'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import GlobeImpl, { GlobeMethods, GlobeProps } from 'react-globe.gl';

type Marker = { location: [number, number]; size?: number; color?: string };
export type PolygonFeature = {
  type: 'Feature';
  properties?: Record<string, any>;
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
  strokeColor?: string;
  fillColor?: string;
  altitude?: number;
};

export function GlobeWithPolygons({
  onGlobeClick,
  onClick,
  markers = [],
  polygons = [],
  ...rest
}: {
  onGlobeClick?: (lat: number, lon: number) => void;
  onClick?: (feature: PolygonFeature, event: MouseEvent) => void;
  markers?: Marker[];
  polygons?: PolygonFeature[];
} & Omit<GlobeProps, 'width'|'height'>) {
  const globeRef = useRef<GlobeMethods | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<{width: number, height: number} | null>(null);

  const pointsData = useMemo(
    () =>
      markers.map(m => ({
        lat: m.location[0],
        lng: m.location[1],
        color: m.color ?? '#1ad8ff',
        size: m.size ?? 0.6,
      })),
    [markers]
  );
  
  useEffect(() => {
    const handleResize = () => {
        if (containerRef.current) {
            setDimensions({
                width: containerRef.current.offsetWidth,
                height: containerRef.current.offsetHeight
            });
        }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!globeRef.current) return;
    const g = globeRef.current;
    g.controls().enableZoom = true;
    g.controls().autoRotate = true;
    g.controls().autoRotateSpeed = 0.35;
    g.pointOfView({ lat: 20, lng: 78, altitude: 2 }, 0);
  }, []);

  const stroke = (f: PolygonFeature) => f.strokeColor ?? '#1A4D2E';
  const fill = (f: PolygonFeature) => f.fillColor ?? 'rgba(26,77,46,0.25)';
  const alt = (f: PolygonFeature) => f.altitude ?? 0.005;

  return (
    <div ref={containerRef} className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]">
     {dimensions && <GlobeImpl
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        showAtmosphere
        atmosphereColor="#8B8C65"
        atmosphereAltitude={0.25}
        
        onPolygonClick={onClick}
        onGlobeClick={({lat, lng}) => onGlobeClick?.(lat, lng)}

        pointsData={pointsData}
        pointLat="lat"
        pointLng="lng"
        pointColor="color"
        pointRadius={(d: any) => d.size}
        pointAltitude={() => 0.01}
        pointsMerge

        polygonsData={polygons}
        polygonStrokeColor={stroke}
        polygonCapColor={fill}
        polygonSideColor={() => 'rgba(0,0,0,0)'}
        polygonAltitude={alt}
        polygonsTransitionDuration={300}
        {...rest}
      />}
    </div>
  );
}
