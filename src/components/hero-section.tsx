'use client';
import dynamic from 'next/dynamic';
import { LogoIcon } from './logo-icon';

const GlobeCta = dynamic(() => import('./globe-cta').then(m => m.GlobeCta), {
  ssr: false,
  loading: () => <div className="absolute inset-0 mx-auto aspect-square h-full max-h-[1000px] max-w-[1000px]"></div>,
});


export function HeroSection() {
  return (
    <section className="relative grid h-screen w-full place-items-center overflow-hidden bg-background">
      {/* Both children will be in the same grid cell, centered */}
      <div className="container relative z-10 flex flex-col items-center text-center">
        <div className="relative h-20 w-80 animate-fade-in-up md:h-28 md:w-[480px]">
          <LogoIcon />
        </div>
        <p
          className="mt-6 max-w-2xl animate-fade-in-up text-lg text-muted-foreground sm:text-xl"
          style={{ animationDelay: '0.4s' }}
        >
          Pioneering Geospatial Intelligence for a Sustainable Future.
        </p>
      </div>
      <GlobeCta />
    </section>
  );
}
