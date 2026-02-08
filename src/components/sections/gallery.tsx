
"use client";

import { useLanguage } from '@/components/language-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function GallerySection() {
  const { t } = useLanguage();
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-12 text-primary">Event Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div 
              key={i} 
              className={`relative overflow-hidden rounded-2xl shadow-md cursor-pointer hover:shadow-xl transition-all ${
                i === 0 ? 'md:row-span-2 md:col-span-1' : ''
              }`}
            >
              <div className="aspect-square md:aspect-auto md:h-full">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                  data-ai-hint={img.imageHint}
                />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity">
                <p className="text-white text-sm font-medium">{img.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
