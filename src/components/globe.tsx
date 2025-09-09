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
    });

    setTimeout(() => (canvasRef.current!.style.opacity = '1'));

    const handlePointerDown = (e: PointerEvent) => {
      pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
      canvasRef.current!.style.cursor = 'grabbing';
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (
        onGlobeClick &&
        pointerInteracting.current !== null &&
        Math.abs(pointerInteractionMovement.current - (e.clientX - pointerInteracting.current)) < 5
      ) {
        const rect = canvasRef.current!.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const [lat, lon] = globe.getCoords(x * 2, y * 2) || [];
        if (lat !== undefined && lon !== undefined) {
           onGlobeClick(lat, lon);
        }
      }
      pointerInteracting.current = null;
      canvasRef.current!.style.cursor = 'grab';
    };

    const handlePointerOut = () => {
      pointerInteracting.current = null;
      canvasRef.current!.style.cursor = 'grab';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (pointerInteracting.current !== null) {
        const delta = e.clientX - pointerInteracting.current;
        pointerInteractionMovement.current = delta;
        api.start({
          r: delta / 200,
        });
      }
    };

    canvasRef.current?.addEventListener('pointerdown', handlePointerDown);
    canvasRef.current?.addEventListener('pointerup', handlePointerUp);
    canvasRef.current?.addEventListener('pointerout', handlePointerOut);
    canvasRef.current?.addEventListener('mousemove', handleMouseMove);

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
      canvasRef.current?.removeEventListener('pointerdown', handlePointerDown);
      canvasRef.current?.removeEventListener('pointerup', handlePointerUp);
      canvasRef.current?.removeEventListener('pointerout', handlePointerOut);
      canvasRef.current?.removeEventListener('mousemove', handleMouseMove);
    };
  }, [api, onGlobeClick, markers]);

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
