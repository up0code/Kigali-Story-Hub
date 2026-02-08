
"use client";

import { useState } from 'react';
import { useLanguage } from '@/components/language-context';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const BOOKS = [
  { id: 1, title: "Tales of the Sun", lang: "rw", img: "book-1", author: "Gasana M." },
  { id: 2, title: "The Desert Fox", lang: "ar", img: "book-2", author: "Laila H." },
  { id: 3, title: "Le Petit Prince", lang: "fr", img: "book-3", author: "Saint-Exupéry" },
  { id: 4, title: "Bright Stars", lang: "en", img: "book-1", author: "Jane Smith" },
];

export function BooksSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const filteredBooks = filter === 'all' ? BOOKS : BOOKS.filter(b => b.lang === filter);

  return (
    <section id="books" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-8 text-primary">Multilingual Bookshelf</h2>
        
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {['all', 'en', 'ar', 'fr', 'rw'].map((l) => (
            <Button
              key={l}
              variant={filter === l ? 'secondary' : 'outline'}
              className="rounded-full"
              onClick={() => setFilter(l)}
            >
              {l === 'all' ? 'All Languages' : l.toUpperCase()}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => {
            const img = PlaceHolderImages.find(i => i.id === book.img);
            return (
              <div key={book.id} className="group cursor-pointer">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg mb-4">
                  <Image
                    src={img?.imageUrl || ''}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" className="rounded-full">View Details</Button>
                  </div>
                </div>
                <h3 className="font-headline text-lg text-primary">{book.title}</h3>
                <p className="text-xs text-muted-foreground">{book.author}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
