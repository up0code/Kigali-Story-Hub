
"use client";

import { useLanguage } from '@/components/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';

export function NewsletterSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="bg-secondary p-8 sm:p-16 rounded-[3rem] text-center text-white relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-headline mb-4">Stay Updated!</h2>
            <p className="text-lg opacity-90 mb-8 font-light italic">
              Get new stories and activity updates directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center max-w-md mx-auto">
              <Input 
                placeholder="Your email address" 
                className="bg-white/20 border-white/30 text-white placeholder:text-white/60 h-12 rounded-2xl"
              />
              <Button className="bg-white text-secondary hover:bg-white/90 h-12 px-8 rounded-2xl font-bold">
                <Send className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
