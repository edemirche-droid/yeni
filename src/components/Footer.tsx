import React from 'react';
import { PageRoute } from '../types/chemistry';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-space-border bg-space-surface-subtle">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-lg font-bold tracking-tight text-star-primary">
            chemunity
          </span>
          <p className="text-sm text-star-muted max-w-md">
            Kimya ve kimya mühendisliği öğrencilerini aynı ağda buluşturan akademik destek ve paylaşım platformu.
          </p>
        </div>

        <nav aria-label="Alt menü" className="flex flex-wrap items-center gap-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="text-sm font-medium text-star-secondary hover:text-cosmos-accent transition-colors cursor-pointer whitespace-nowrap"
          >
            Anasayfa
          </button>
          <button
            type="button"
            onClick={() => handleNav('simulations')}
            className="text-sm font-medium text-star-secondary hover:text-cosmos-accent transition-colors cursor-pointer whitespace-nowrap"
          >
            Simülasyon
          </button>
          <button
            type="button"
            onClick={() => handleNav('blog')}
            className="text-sm font-medium text-star-secondary hover:text-cosmos-accent transition-colors cursor-pointer whitespace-nowrap"
          >
            Blog
          </button>
        </nav>
      </div>
    </footer>
  );
};
