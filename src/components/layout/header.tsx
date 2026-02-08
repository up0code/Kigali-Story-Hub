
"use client";

import { useState } from 'react';
import { useLanguage } from '@/components/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Menu, X, Search, Lock } from 'lucide-react';
import { AdminLoginDialog } from '@/components/admin/login-dialog';

export function Header() {
  const { language, setLanguage, searchQuery, setSearchQuery, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  const navLinks = [
    { name: t('home'), id: 'home' },
    { name: t('stories'), id: 'stories' },
    { name: t('activities'), id: 'activities' },
    { name: t('books'), id: 'books' },
    { name: t('resources'), id: 'resources' },
    { name: t('community'), id: 'community' },
    { name: t('gallery'), id: 'gallery' },
    { name: t('support'), id: 'support' },
  ];

  const languages: { code: 'en' | 'ar' | 'fr' | 'rw'; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'FR' },
    { code: 'rw', label: 'RW' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar with tools */}
        <div className="flex justify-between items-center py-2 border-b text-xs sm:text-sm">
          <div className="flex gap-1 sm:gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 rounded transition-colors ${
                  language === lang.code ? 'bg-primary text-white' : 'hover:bg-muted'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowAdminLogin(true)}
            className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>{t('admin_panel')}</span>
          </button>
        </div>

        {/* Main Nav */}
        <div className="flex justify-between items-center py-4">
          <div className="flex flex-col cursor-pointer" onClick={() => scrollToSection('home')}>
            <h1 className="text-xl sm:text-2xl font-headline text-primary leading-tight">
              {t('site_title')}
            </h1>
            <p className="text-[10px] sm:text-xs text-secondary italic">
              {t('site_tagline')}
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </nav>
            <div className="relative w-48">
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search_placeholder')} 
                className="pl-8 text-xs rounded-full border-primary/20"
              />
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          <button className="lg:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b shadow-lg animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col p-4 gap-2">
            <div className="relative mb-4">
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search_placeholder')} 
                className="pl-8 text-xs rounded-full border-primary/20"
              />
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left p-2 hover:bg-muted rounded-md transition-colors"
              >
                {link.name}
              </button>
            ))}
          </nav>
        </div>
      )}

      <AdminLoginDialog open={showAdminLogin} onOpenChange={setShowAdminLogin} />
    </header>
  );
}
