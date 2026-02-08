
"use client";

import { useLanguage } from '@/components/language-context';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-headline text-primary mb-6">{t('site_title')}</h3>
            <p className="text-sm opacity-70 italic">{t('site_tagline')}</p>
          </div>
          
          <div>
            <h4 className="text-lg font-headline mb-6 text-secondary">{t('contact')}</h4>
            <div className="space-y-4">
              <p className="flex items-center gap-3 text-sm opacity-80 hover:opacity-100 cursor-pointer transition-opacity">
                <Mail className="w-4 h-4 text-primary" /> info@kigalistoryhub.com
              </p>
              <p className="flex items-center gap-3 text-sm opacity-80 hover:opacity-100 cursor-pointer transition-opacity">
                <Phone className="w-4 h-4 text-primary" /> +250 123 456 789
              </p>
              <p className="flex items-center gap-3 text-sm opacity-80 hover:opacity-100 cursor-pointer transition-opacity">
                <MapPin className="w-4 h-4 text-primary" /> Kigali, Rwanda
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-headline mb-6 text-secondary">Follow Us</h4>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="p-2 rounded-full bg-white/5 hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-headline mb-6 text-secondary">Community</h4>
            <p className="text-sm opacity-80 leading-relaxed italic">
              "Every child is a story waiting to be told. Join us in preserving our culture one word at a time."
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs opacity-50">
          <p>&copy; {new Date().getFullYear()} Kigali Story Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
