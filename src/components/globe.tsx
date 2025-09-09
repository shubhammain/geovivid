
'use client';
import { useEffect, useMemo, useRef } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';

type Marker = { location: [number, number]; size?: number; color?: string };
export type PolygonFeature = {
  // Minimal GeoJSON Polygon or MultiPolygon
  type: 'Feature';
  properties?: Record<string, any>;
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
  // Optional styling per feature:
  strokeColor?: string;
  strokeWidth?: number;     // km on globe.gl; we'll convert to altitude-based line
  fillColor?: string;
  altitude?: number;        // “height” of fill above surface
};

export function GlobeWithPolygons({
  onGlobeClick,
  markers = [],
  polygons = [],
  autoRotate = true
}: {
  onGlobeClick?: (lat: number, lon: number) => void;
  markers?: Marker[];
  polygons?: PolygonFeature[]; // GeoJSON-like features
  autoRotate?: boolean;
}) {
  const globeRef = useRef<GlobeMethods | null>(null);

  // Convert our markers to globe.gl format
  const pointsData = useMemo(
    () =>
      (markers || []).map(m => ({
        lat: m.location[0],
        lng: m.location[1],
        size: m.size ?? 0.6,     // in deg screen-space; globe.gl scales visually
        color: m.color ?? '#1ad8ff'
      })),
    [markers]
  );

  // Globe appearance
  useEffect(() => {
    if (!globeRef.current) return;
    const globe = globeRef.current;
    globe.controls().enableZoom = true;
    globe.controls().autoRotate = !!autoRotate;
    globe.controls().autoRotateSpeed = 0.35;

    // Optional: dark theme tweaks
    globe.pointOfView({ lat: 20, lng: 78, altitude: 2.1 }, 0);
  }, [autoRotate]);

  // Helpers to read polygon styling from feature
  const getStroke = (f: PolygonFeature) => f.strokeColor ?? '#ffffff';
  const getFill = (f: PolygonFeature) => f.fillColor ?? 'rgba(26, 216, 255, 0.12)';
  const getAlt  = (f: PolygonFeature) => f.altitude ?? 0.0025; // small lift for fill (0 for just boundary)

  return (
    <div className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]">
      <Globe
        ref={globeRef}
        width={1000}
        height={1000}
        animateIn={true}
        backgroundColor="rgba(0,0,0,0)"
        showAtmosphere={true}
        atmosphereColor="rgba(255,255,255,0.9)"
        atmosphereAltitude={0.25}

        // Base textures (built-in defaults are fine, but you can swap URLs)
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        
        onGlobeClick={({ lat, lng }) => {
            if (onGlobeClick) {
                onGlobeClick(lat, lng);
            }
        }}

        // Markers (points)
        pointsData={pointsData}
        pointLat="lat"
        pointLng="lng"
        pointAltitude={() => 0.01}
        pointColor="color"
        pointRadius={(d: any) => d.size ?? 0.6}
        pointsMerge={true}

        // Polygons (true vector boundaries)
        polygonsData={polygons}
        polygonCapColor={getFill}
        polygonSideColor={() => 'rgba(0,0,0,0)'} // no side color (flat)
        polygonStrokeColor={getStroke}
        polygonAltitude={getAlt}
        polygonLabel={(f: any) => f?.properties?.name || ''} // optional

        polygonsTransitionDuration={0}
      />
    </div>
  );
}
