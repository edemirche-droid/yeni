import React, { useState } from 'react';
import { PageRoute } from '../types/chemistry';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onJoinNetwork: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onJoinNetwork }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinClick = () => {
    setMobileMenuOpen(false);
    onJoinNetwork();
  };

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Anasayfa' },
    { id: 'simulations', label: 'Simülasyon' },
    { id: 'blog', label: 'Blog' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-space-canvas/90 backdrop-blur-md border-b border-space-border">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-star-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmos-accent rounded cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-md bg-cosmos-cobalt/20 border border-cosmos-accent/40 text-cosmos-accent flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              hub
            </span>
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-star-primary whitespace-nowrap shrink-0">
            chemunity
          </span>
        </button>

        {/* Zone 2: Clean Text Nav Links */}
        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cosmos-accent rounded-sm ${
                  isActive
                    ? 'text-cosmos-accent border-b-2 border-cosmos-accent'
                    : 'text-star-secondary hover:text-star-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleJoinClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-md bg-cosmos-accent text-space-canvas font-semibold text-sm hover:bg-cosmos-accent-hover transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmos-accent"
          >
            Ağa Katıl
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-space-border bg-space-surface text-star-secondary hover:text-star-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-space-border bg-space-surface px-4 py-4"
        >
          <nav aria-label="Mobil menü" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-cosmos-cobalt/20 text-cosmos-accent border border-cosmos-accent/30'
                      : 'text-star-secondary hover:bg-space-surface-elevated'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleJoinClick}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 rounded-md bg-cosmos-accent text-space-canvas font-semibold text-sm cursor-pointer"
            >
              Ağa Katıl
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
