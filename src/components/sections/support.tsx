
"use client";

import { useLanguage } from '@/components/language-context';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Heart, Crown } from 'lucide-react';

const OPTIONS = [
  { icon: ShoppingBag, title: "Book Store", desc: "Purchase physical copies to read offline.", btn: "Browse Books" },
  { icon: Heart, title: "Donations", desc: "Help us keep stories free for everyone.", btn: "Donate Now" },
  { icon: Crown, title: "Membership", desc: "Unlock premium content and events.", btn: "Join Now" }
];

export function SupportSection() {
  const { t } = useLanguage();

  return (
    <section id="support" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-12 text-primary">Support Our Mission</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OPTIONS.map((opt, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-primary/10 flex flex-col items-center text-center">
              <opt.icon className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-headline mb-4 text-primary">{opt.title}</h3>
              <p className="text-muted-foreground mb-8">{opt.desc}</p>
              <Button className="w-full rounded-2xl bg-primary hover:bg-primary/90 text-white py-6">
                {opt.btn}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
