import React, { useMemo, useState } from 'react';
import { SIMULATIONS } from '../data/simulationsData';
import { PageRoute, SimulationCategory } from '../types/chemistry';

interface SimulationsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const SimulationsPage: React.FC<SimulationsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<SimulationCategory>('all');

  const filterOptions: { id: SimulationCategory; label: string }[] = [
    { id: 'all', label: 'Tümü' },
    { id: 'gazlar', label: 'Gazlar' },
    { id: 'termodinamik', label: 'Termodinamik' },
    { id: 'elektrokimya', label: 'Elektrokimya' },
  ];

  const visibleSimulations = useMemo(() => {
    if (filter === 'all') return SIMULATIONS;
    return SIMULATIONS.filter((s) => s.category === filter);
  }, [filter]);

  return (
    <>
      <section className="orbital-grid border-b border-space-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-3">
          <span className="font-mono text-xs text-cosmos-accent">CHEMUNITY · SİMÜLASYON</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-star-primary tracking-tight text-balance">
            Kimya ve Proses Simülasyonları
          </h1>
          <p className="text-base text-star-secondary max-w-2xl leading-relaxed">
            Kimya ve kimya mühendisliği öğrencileri için hazırlanacak etkileşimli modüller bu alanda yayınlanacaktır.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl font-semibold text-star-primary">
            Simülasyon Arşivi
          </h2>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Simülasyon kategorileri"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.id)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-cosmos-accent text-space-canvas'
                      : 'bg-space-surface border border-space-border text-star-secondary hover:border-cosmos-accent/60 hover:text-star-primary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleSimulations.length === 0 ? (
          <div className="rounded-xl bg-space-surface border border-space-border p-10 md:p-14 text-center flex flex-col items-center justify-center gap-4 min-h-[280px]">
            <span className="material-symbols-outlined text-[38px] text-cosmos-accent" aria-hidden="true">
              science
            </span>
            <h3 className="font-display text-xl font-semibold text-star-primary">
              Henüz simülasyon eklenmedi
            </h3>
            <p className="text-sm md:text-base text-star-secondary max-w-md leading-relaxed">
              Yeni kimya ve proses mühendisliği simülasyonları yayınlandığında bu sayfada listelenecektir.
            </p>
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-2 px-5 py-2.5 rounded-md border border-space-border-bright bg-space-surface-elevated text-sm font-medium text-star-primary hover:border-cosmos-accent transition-colors cursor-pointer"
            >
              Anasayfaya Dön
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {visibleSimulations.map((sim) => (
              <article
                key={sim.id}
                className="h-full flex flex-col justify-between rounded-xl bg-space-surface border border-space-border p-6 gap-4"
              >
                <div className="flex flex-col gap-2">
                  <header className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-cosmos-accent">{sim.weekLabel}</span>
                    <span className="text-star-muted tabular-nums">{sim.formula}</span>
                  </header>
                  <h3 className="font-display text-lg font-semibold text-star-primary">{sim.title}</h3>
                  <p className="text-sm text-star-secondary">{sim.description}</p>
                </div>
                <footer className="pt-3 border-t border-space-border text-xs text-star-muted">
                  {sim.categoryLabel}
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
};
