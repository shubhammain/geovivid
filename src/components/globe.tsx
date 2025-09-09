
'use client';
import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { useSpring } from 'react-spring';

export function Globe({
  onGlobeClick,
  markers,
}: {
  onGlobeClick?: (lat: number, lon: number) => void;
  markers?: { location: [number, number]; size: number }[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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

    const globe = createGlobe(canvasRef.current, {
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
      onPointerDown: (e: PointerEvent) => {
        if (canvasRef.current) {
            pointerInteracting.current =
            e.clientX - pointerInteractionMovement.current;
            canvasRef.current.style.cursor = 'grabbing';
        }
      },
      onPointerUp: (e: PointerEvent, coords: [number, number] | null) => {
        if (canvasRef.current) {
            pointerInteracting.current = null;
            canvasRef.current.style.cursor = 'grab';
        }
        if (coords && onGlobeClick && Math.abs(pointerInteractionMovement.current) < 5) {
            onGlobeClick(coords[0], coords[1]);
        }
      },
      onPointerOut: () => {
          if(canvasRef.current) {
            pointerInteracting.current = null;
            canvasRef.current.style.cursor = 'grab';
          }
      },
      onPointerMove: (e: PointerEvent) => {
        if (pointerInteracting.current !== null && canvasRef.current) {
          const delta = e.clientX - pointerInteracting.current;
          pointerInteractionMovement.current = delta;
          api.start({
            r: delta / 200,
          });
        }
      },
    });

    setTimeout(() => (canvasRef.current!.style.opacity = '1'));

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [api, markers, onGlobeClick, r]);

  return (
    <div className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]">
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-500"
        style={{ cursor: 'grab' }}
      />
    </div>
  );
}
