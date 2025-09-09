
'use client';
import { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { useSpring } from 'react-spring';
import geoJson from '@/lib/countries.geo.json';

export function Globe({
  onGlobeClick,
  markers,
}: {
  onGlobeClick?: (lat: number, lon: number) => void;
  markers?: { location: [number, number]; size: number }[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const globeRef = useRef<any>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const [{ r }, api] = useSpring(() => ({
    r: 0,
    config: {
      mass: 1,
      tension: 280,
      friction: 40,
      precision: 0.001,
    },
  }));
  const [isHovering, setHovering] = useState(false);

  useEffect(() => {
    let phi = 0;
    let width = 0;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener('resize', onResize);
    onResize();

    if (!canvasRef.current) return;

    globeRef.current = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.2,
      dark: 0,
      diffuse: 1.2,
      mapSamples: 20000,
      mapBrightness: 2,
      baseColor: [0.85, 0.85, 0.85],
      markerColor: [0.1, 0.8, 1],
      glowColor: [0.9, 0.9, 0.9],
      markers: markers || [],
      onRender: (state) => {
        if (!pointerInteracting.current) {
          phi += 0.005;
        }
        state.phi = phi + r.get();
        state.width = width * 2;
        state.height = width * 2;
      },
      onPointerDown: (e) => {
        pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
        if (canvasRef.current) {
          canvasRef.current.style.cursor = 'grabbing';
        }
      },
      onPointerUp: (e, coords) => {
        if (Math.abs(pointerInteractionMovement.current) < 5 && coords && onGlobeClick) {
          onGlobeClick(coords[0], coords[1]);
        }
        pointerInteracting.current = null;
        if (canvasRef.current) {
          canvasRef.current.style.cursor = 'grab';
        }
      },
      onPointerOut: () => {
        pointerInteracting.current = null;
        if (canvasRef.current) {
          canvasRef.current.style.cursor = 'grab';
        }
      },
      onPointerMove: (e) => {
        if (pointerInteracting.current !== null) {
          const delta = e.clientX - pointerInteracting.current;
          pointerInteractionMovement.current = delta;
          api.start({
            r: delta / 200,
          });
        }
      },
    });

    // Add polygons
    const ctx = canvasRef.current.getContext('2d');
    if (ctx) {
        const path = new Path2D(geoJson.features[0].geometry.coordinates[0][0].map((p: any) => `${p[0]},${p[1]}`).join('L'));
        ctx.stroke(path);
    }
    

    setTimeout(() => canvasRef.current && (canvasRef.current.style.opacity = '1'));

    return () => {
      globeRef.current?.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [api, markers, onGlobeClick, r]);

  return (
    <div
      className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-500"
        style={{ cursor: 'grab' }}
      />
    </div>
  );
}
