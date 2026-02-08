
"use client";

import { useLanguage } from '@/components/language-context';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const { t } = useLanguage();
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section id="home" className="relative h-[60vh] sm:h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || ''}
          fill
          className="object-cover brightness-50"
          data-ai-hint={heroImg?.imageHint}
          priority
        />
      </div>
      <div className="relative z-10 text-center text-white px-4 max-w-4xl animate-in fade-in zoom-in duration-700">
        <h2 className="text-4xl sm:text-6xl font-headline mb-6 drop-shadow-lg">
          {t('hero_title')}
        </h2>
        <p className="text-lg sm:text-2xl mb-8 font-body font-light max-w-2xl mx-auto opacity-90">
          {t('hero_subtitle')}
        </p>
        <Button 
          size="lg" 
          className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg shadow-xl hover:scale-105 transition-transform"
          onClick={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <PlayCircle className="mr-2 w-6 h-6" />
          {t('start_listening')}
        </Button>
      </div>
    </section>
  );
}
