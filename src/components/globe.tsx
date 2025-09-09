'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import GlobeImpl, { GlobeMethods, type Polygon } from 'react-globe.gl';
import * as THREE from 'three';
import type { GlobeStyle } from './globe-cta';

export type PolygonFeature = Polygon & {
  properties?: Record<string, any>;
  fillColor?: string;
  altitude?: number;
};

const globeStyles: Record<GlobeStyle, string> = {
  day: '//unpkg.com/three-globe/example/img/earth-day.jpg',
  dark: '//unpkg.com/three-globe/example/img/earth-dark.jpg',
  satellite: '//unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
  light: '//unpkg.com/three-globe/example/img/earth-dark.jpg', // Using dark map for grayscale effect
};

export function Globe({
  onClick,
  polygons = [],
  globeStyle = 'dark',
  autoRotate = true,
}: {
  onClick?: (feature: PolygonFeature, event: MouseEvent) => void;
  polygons?: PolygonFeature[];
  globeStyle?: GlobeStyle;
  autoRotate?: boolean;
}) {
  const globeRef = useRef<GlobeMethods | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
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
    g.pointOfView({ lat: 20, lng: 78, altitude: 2 }, 0);
  }, []);

  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = autoRotate;
      globeRef.current.controls().autoRotateSpeed = 0.35;
    }
  }, [autoRotate]);


  const stroke = () => '#1A4D2E';
  const fill = (f: PolygonFeature) => f.fillColor ?? 'rgba(26,77,46,0.25)';
  const alt = (f: PolygonFeature) => f.altitude ?? 0.005;

  const atmosphereColor = useMemo(() => {
    switch (globeStyle) {
      case 'dark':
        return '#8B8C65';
      case 'light':
        return '#ADD8E6'; // Light blue for the light gray map
      default:
        return '#4682B4';
    }
  }, [globeStyle]);
  
  useEffect(() => {
    if (globeRef.current?.globeMaterial) {
      const material = globeRef.current.globeMaterial() as THREE.MeshPhongMaterial;
      material.color = new THREE.Color(globeStyle === 'light' ? 0xbbbbbb : 0xffffff);
    }
  }, [globeStyle]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]"
    >
      {dimensions && <GlobeImpl
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl={globeStyles[globeStyle]}
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        showAtmosphere
        atmosphereColor={atmosphereColor}
        atmosphereAltitude={0.25}

        onPolygonClick={onClick}

        polygonsData={polygons}
        polygonStrokeColor={stroke}
        polygonCapColor={fill}
        polygonSideColor={() => 'rgba(0,0,0,0)'}
        polygonAltitude={alt}
        polygonsTransitionDuration={300}
      />}
    </div>
  );
}
