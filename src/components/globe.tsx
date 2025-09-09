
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

  const handleCanvasPointerDown = (e: PointerEvent) => {
    pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
    canvasRef.current!.style.cursor = 'grabbing';
  };

  const handleCanvasPointerUp = () => {
    pointerInteracting.current = null;
    canvasRef.current!.style.cursor = 'grab';
  };

  const handleCanvasPointerOut = () => {
    pointerInteracting.current = null;
    canvasRef.current!.style.cursor = 'grab';
  };

  const handleCanvasMouseMove = (e: MouseEvent) => {
    if (pointerInteracting.current !== null) {
      const delta = e.clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      api.start({
        r: delta / 200,
      });
    }
  };

  const handleGlobePointerUp = (lat: number, lon: number) => {
      if (onGlobeClick && pointerInteracting.current !== null) {
        // This is a click event if the mouse didn't move much
        if (Math.abs(pointerInteractionMovement.current) < 5) {
           onGlobeClick(lat, lon);
        }
      }
      pointerInteractionMovement.current = 0;
  }

  useEffect(() => {
    let phi = 0;
    let width = 0;
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth);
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
      baseColor: [0.8, 0.8, 0.8],
      markerColor: [0.1, 0.8, 1],
      glowColor: [0.5, 0.5, 0.5],
      markers: markers || [],
      onRender: (state) => {
        if (!pointerInteracting.current) {
          phi += 0.005;
        }
        state.phi = phi + r.get();
        state.width = width * 2;
        state.height = width * 2;
      },
       onPointerUp: (e, coords) => {
          if (coords) {
            handleGlobePointerUp(coords.lat, coords.lng);
          }
       }
    });

    globeRef.current = globe;

    setTimeout(() => (canvasRef.current!.style.opacity = '1'));

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [api, markers]);


  useEffect(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.addEventListener('pointerdown', handleCanvasPointerDown as EventListener);
        canvas.addEventListener('pointerup', handleCanvasPointerUp as EventListener);
        canvas.addEventListener('pointerout', handleCanvasPointerOut as EventListener);
        canvas.addEventListener('mousemove', handleCanvasMouseMove as EventListener);
        return () => {
            canvas.removeEventListener('pointerdown', handleCanvasPointerDown as EventListener);
            canvas.removeEventListener('pointerup', handleCanvasPointerUp as EventListener);
            canvas.removeEventListener('pointerout', handleCanvasPointerOut as EventListener);
            canvas.removeEventListener('mousemove', handleCanvasMouseMove as EventListener);
        };
      }
  }, []);

  return (
    <div className="absolute inset-0 z-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]">
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-500"
        style={{ cursor: 'grab' }}
      />
    </div>
  );
}
