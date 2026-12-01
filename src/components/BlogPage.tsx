import React, { useMemo, useState } from 'react';
import { BLOG_ARTICLES } from '../data/simulationsData';
import { BlogArticle, PageRoute } from '../types/chemistry';

interface BlogPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const categories = useMemo(
    () => ['Tümü', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))],
    []
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Tümü') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  if (activeArticle) {
    return (
      <>
        <section className="orbital-grid border-b border-space-border">
          <div className="max-w-[920px] mx-auto px-4 md:px-6 py-12 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cosmos-accent hover:underline self-start cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Tüm Yazılara Dön</span>
            </button>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-star-muted">
              <span className="text-cosmos-accent">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold text-star-primary text-balance">
              {activeArticle.title}
            </h1>
            <p className="text-base md:text-lg text-star-secondary">{activeArticle.summary}</p>
          </div>
        </section>

        <article className="max-w-[920px] mx-auto px-4 md:px-6 py-12 pb-20 flex flex-col gap-8">
          {activeArticle.sections.map((sec) => (
            <section key={sec.heading} className="flex flex-col gap-3">
              <h2 className="font-display text-2xl font-semibold text-star-primary">{sec.heading}</h2>
              <p className="text-base text-star-secondary leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </article>
      </>
    );
  }

  return (
    <>
      <section className="orbital-grid border-b border-space-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-3">
          <span className="font-mono text-xs text-cosmos-accent">CHEMUNITY · BLOG</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-star-primary tracking-tight text-balance">
            Kimya ve Mühendislik Blogu
          </h1>
          <p className="text-base text-star-secondary max-w-2xl leading-relaxed">
            Kimya ve kimya mühendisliği öğrencilerinin hazırladığı teknik notlar, staj tecrübeleri ve rehber yazılar burada yayınlanacaktır.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 pb-20">
        {categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Blog kategorileri">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-cosmos-accent text-space-canvas'
                      : 'bg-space-surface border border-space-border text-star-secondary hover:border-cosmos-accent/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {filteredArticles.length === 0 ? (
          <div className="rounded-xl bg-space-surface border border-space-border p-10 md:p-14 text-center flex flex-col items-center justify-center gap-4 min-h-[280px]">
            <span className="material-symbols-outlined text-[38px] text-cosmos-accent" aria-hidden="true">
              article
            </span>
            <h2 className="font-display text-xl font-semibold text-star-primary">
              Henüz blog yazısı yayınlanmadı
            </h2>
            <p className="text-sm md:text-base text-star-secondary max-w-md leading-relaxed">
              Topluluk üyelerimizden ilk yazılar eklendiğinde burada okuyabilirsiniz.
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="h-full flex flex-col justify-between rounded-xl bg-space-surface border border-space-border p-6 gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-star-muted font-mono">
                    <span className="text-cosmos-accent">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-star-primary">{article.title}</h2>
                  <p className="text-sm text-star-secondary">{article.summary}</p>
                </div>

                <footer className="pt-3 border-t border-space-border flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-star-muted truncate">
                    {article.keyFormula}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticle(article);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-sm font-semibold text-cosmos-accent hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Yazıyı Oku
                  </button>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
};
