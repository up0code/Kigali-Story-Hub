
"use client";

import { useLanguage } from '@/components/language-context';
import { MessageCircle, Star, Share2 } from 'lucide-react';

const CARDS = [
  { icon: MessageCircle, title: "Discussion Forums", desc: "Connect with other parents and share story insights." },
  { icon: Star, title: "Story Ratings", desc: "Help others find the best content by sharing your feedback." },
  { icon: Share2, title: "Kid Submissions", desc: "Empower children to write and share their own stories." }
];

export function CommunitySection() {
  const { t } = useLanguage();

  return (
    <section id="community" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-12 text-primary">Join the Hub Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {CARDS.map((card, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-6 relative">
                <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl animate-pulse"></div>
                <div className="relative p-6 rounded-full bg-white shadow-lg">
                  <card.icon className="w-10 h-10 text-secondary" />
                </div>
              </div>
              <h3 className="text-2xl font-headline mb-4 text-primary">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
