import React, { useState } from 'react';
import { PageRoute } from '../types/chemistry';
import { SmartImage } from './SmartImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

interface NetworkSubmission {
  fullName: string;
  email: string;
  department: string;
  university: string;
  interest: string;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Kimya Mühendisliği');
  const [university, setUniversity] = useState('');
  const [interest, setInterest] = useState('Akademik Destek ve Ders Notları');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<NetworkSubmission | null>(null);

  const scrollToJoin = () => {
    const el = document.getElementById('ag-katilim');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedUni = university.trim();

    if (trimmedName.length < 2) {
      setFormError('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    if (trimmedUni.length < 2) {
      setFormError('Lütfen üniversite veya kurum bilginizi girin.');
      return;
    }

    setFormError(null);
    setSubmitted({
      fullName: trimmedName,
      email: trimmedEmail,
      department,
      university: trimmedUni,
      interest,
    });
  };

  const missionPillars = [
    {
      index: '01.',
      kicker: 'Kampüsler Arası Erişim',
      title: 'Öğrencilere Ulaşmak ve Ortak Zemin Kurmak',
      description:
        'Türkiye’nin dört bir yanındaki kimya ve kimya mühendisliği öğrencilerini aynı platformda buluşturuyor, ders dönemindeki yalnızlığı dayanışmaya dönüştürüyoruz.',
      image: '/src/assets/images/card_student_network_1796118237744.jpg',
      alt: 'Laboratuvar masasında proses akış diyagramları üzerinde çalışan kimya mühendisliği öğrencileri',
      fallbackTitle: 'Öğrenci İş Birliği ve Çalışma Ağı',
    },
    {
      index: '02.',
      kicker: 'Temel Bilim ve Uygulama',
      title: 'Laboratuvar ve Teorik Derslerde Yardımlaşma',
      description:
        'Analitik kimyadan termodinamiğe, kütle-enerji denkliklerinden reaktör tasarımına kadar zorlu konularda sade rehberler ve akran desteği sağlıyoruz.',
      image: '/src/assets/images/card_molecular_lab_1796118236607.jpg',
      alt: 'Koyu mavi aydınlatmalı laboratuvar tezgahında mavi çözeltiler içeren balon jojeler ve ayırma hunileri',
      fallbackTitle: 'Kimya Laboratuvarı ve Analitik Çözümler',
    },
    {
      index: '03.',
      kicker: 'Proses ve Sektör Köprüsü',
      title: 'Güçlü Bir Mühendislik ve Kariyer Ağı',
      description:
        'Staj tecrübeleri, pilot tesis projeleri ve mezun buluşmalarıyla öğrencilerin henüz okul sıralarındayken sektörle bağ kurmasını kolaylaştırıyoruz.',
      image: '/src/assets/images/card_process_reactor_1796118236093.jpg',
      alt: 'Paslanmaz çelik ve cam kimyasal reaktör ünitesi ile dijital akış ölçerler',
      fallbackTitle: 'Proses Reaktörü ve Mühendislik Tasarımı',
    },
  ];

  return (
    <>
      {/* 1. Hero Proposition */}
      <section className="orbital-grid border-b border-space-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gap-6">
              <p className="font-mono text-xs tracking-wider text-cosmos-accent">
                KİMYA VE KİMYA MÜHENDİSLİĞİ ÖĞRENCİ AĞI
              </p>

              <h1
                className="font-display font-bold text-star-primary tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Molekülden Prosese Uzanan Ortak Öğrenci Yörüngesi
              </h1>

              <p className="text-base md:text-lg text-star-secondary leading-relaxed max-w-xl tracking-[0.01em]">
                chemunity; kimya ve kimya mühendisliği öğrencilerine ulaşmak, zorlu akademik süreçlerde destek olmak ve mezuniyete kadar sürecek güçlü bir mesleki ağ kurmak için tasarlandı.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={scrollToJoin}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-cosmos-accent text-space-canvas font-semibold text-sm hover:bg-cosmos-accent-hover transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  chemunity Ağına Katıl
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigate('simulations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-star-secondary hover:text-cosmos-accent transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Simülasyon Alanına Git</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden border border-space-border bg-space-surface">
                <SmartImage
                  src="/src/assets/images/hero_chemeng_cosmos_1796118236433.jpg"
                  alt="Mavi laboratuvar ışıkları altında distilasyon kolonları ve ısı değiştiricilerle çalışan kimya mühendisleri"
                  fallbackTitle="chemunity Proses Mühendisliği Merkezi"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space-canvas/95 via-space-canvas/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1">
                  <span className="font-mono text-xs text-cosmos-accent">
                    Proses Mühendisliği · Temel Kimya · Dayanışma
                  </span>
                  <p className="text-sm text-star-primary font-medium">
                    Laboratuvar tezgahından endüstriyel pilot tesislere kadar birlikte öğrenen öğrenci topluluğu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column Value Strip below Hero */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-space-border rounded-xl bg-space-surface/80 divide-y sm:divide-y-0 sm:divide-x divide-space-border">
            <div className="p-6 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-cosmos-accent tabular-nums">01 / ODAK</span>
              <h2 className="font-display text-base font-semibold text-star-primary">
                Kimya &amp; Kimya Mühendisliği
              </h2>
              <p className="text-sm text-star-muted">
                İki kardeş disiplinin öğrencilerini tek ortak ekosistemde birleştirir.
              </p>
            </div>
            <div className="p-6 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-cosmos-accent tabular-nums">02 / DESTEK</span>
              <h2 className="font-display text-base font-semibold text-star-primary">
                Ders ve Lab Yardımlaşması
              </h2>
              <p className="text-sm text-star-muted">
                Kütle denkliği, termodinamik ve deney raporlarında akran rehberliği.
              </p>
            </div>
            <div className="p-6 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-cosmos-accent tabular-nums">03 / BAĞLANTI</span>
              <h2 className="font-display text-base font-semibold text-star-primary">
                Üniversiteler Arası Ağ
              </h2>
              <p className="text-sm text-star-muted">
                Farklı şehirlerden öğrencilerle ortak proje ve çalışma grupları.
              </p>
            </div>
            <div className="p-6 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-cosmos-accent tabular-nums">04 / KARİYER</span>
              <h2 className="font-display text-base font-semibold text-star-primary">
                Staj ve Sektör Köprüsü
              </h2>
              <p className="text-sm text-star-muted">
                Mezun tecrübeleri ve üretim tesisi süreçlerine erken erişim.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission Pillars with Chemical Engineering Visuals */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="flex flex-col gap-3 max-w-2xl mb-12">
          <span className="font-mono text-xs text-cosmos-accent">MİSYONUMUZ</span>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-star-primary tracking-tight text-balance">
            Bilgiyi Paylaşan, Birbirini Yukarı Çeken Bir Kimya Topluluğu
          </h2>
          <p className="text-base text-star-secondary leading-relaxed">
            Amacımız yalnızca içerik sunmak değil; kimya ve kimya mühendisliği öğrencilerinin soru sorabildiği, proje üretebildiği ve kariyer yolculuğunda yalnız kalmadığı bir ağ kurmaktır.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {missionPillars.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col rounded-xl border border-space-border bg-space-surface overflow-hidden"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-space-border bg-space-surface-elevated">
                <SmartImage
                  src={pillar.image}
                  alt={pillar.alt}
                  fallbackTitle={pillar.fallbackTitle}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-star-muted">
                  <span className="text-cosmos-accent">{pillar.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pillar.kicker}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-star-primary text-balance">
                  {pillar.title}
                </h3>
                <p className="text-sm md:text-base text-star-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Asymmetric Capabilities & Platform Navigation */}
      <section className="border-y border-space-border bg-space-surface-subtle">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-xl border border-space-border bg-space-surface p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs text-cosmos-accent">NASIL YARDIM EDİYORUZ?</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-star-primary text-balance">
                Temel Bilimden Endüstriyel Ölçeğe Uzanan Dayanışma Modeli
              </h2>
              <p className="text-base text-star-secondary leading-relaxed">
                Üniversite yıllarında karşılaşılan teorik boşlukları, staj belirsizliklerini ve laboratuvar zorluklarını birlikte aşıyoruz. İster birinci sınıf öğrencisi olun ister bitirme tezi hazırlayın, chemunity ağında size destek olacak bir ekip arkadaşı mutlaka vardır.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-space-border">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-base font-semibold text-star-primary">
                  Akademik Rehberlik
                </h3>
                <p className="text-sm text-star-muted leading-relaxed">
                  Akışkanlar mekaniği, ısı transferi, organik kimya ve proses kontrol dersleri için paylaşımlı çalışma kaynakları.
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-base font-semibold text-star-primary">
                  Sektör &amp; Staj Paylaşımları
                </h3>
                <p className="text-sm text-star-muted leading-relaxed">
                  Petrokimya, ilaç, polimer, enerji ve Ar-Ge merkezlerinde staj yapmış öğrencilerin gerçek deneyimleri.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex-1 rounded-xl border border-space-border bg-space-surface p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-cosmos-accent">01 · ETKİLEŞİMLİ ALAN</span>
                <h3 className="font-display text-xl font-semibold text-star-primary">
                  Simülasyon Modülleri
                </h3>
                <p className="text-sm text-star-secondary leading-relaxed">
                  Kimya ve kimya mühendisliği süreçlerini görselleştirecek yeni simülasyonlar için ayrılmış çalışma alanı.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate('simulations');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-cosmos-accent hover:text-cosmos-accent-hover self-start cursor-pointer"
              >
                <span>Simülasyon Sayfasını Aç</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="flex-1 rounded-xl border border-space-border bg-space-surface p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-cosmos-accent">02 · BİLGİ PAYLAŞIMI</span>
                <h3 className="font-display text-xl font-semibold text-star-primary">
                  Topluluk Blogu
                </h3>
                <p className="text-sm text-star-secondary leading-relaxed">
                  Öğrencilerden ve mezunlardan teknik incelemeler, kariyer notları ve mühendislik yazıları için yayın alanı.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate('blog');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-cosmos-accent hover:text-cosmos-accent-hover self-start cursor-pointer"
              >
                <span>Blog Sayfasını Aç</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Network Join Form */}
      <section id="ag-katilim" className="max-w-[1280px] mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="rounded-xl border border-space-border bg-space-surface p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-xs text-cosmos-accent">TOPLULUĞA KATIL</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-star-primary text-balance">
              chemunity Öğrenci ve Mühendis Ağına Dahil Olun
            </h2>
            <p className="text-base text-star-secondary leading-relaxed">
              Bilginizi paylaşmak, ders desteği almak veya sektörden yeni bağlantılar kurmak için topluluk kaydınızı oluşturun.
            </p>
            <div className="pt-4 border-t border-space-border flex flex-col gap-2 text-sm text-star-muted">
              <span>Kimya Bölümü Öğrencileri</span>
              <span>Kimya Mühendisliği Öğrencileri</span>
              <span>Araştırmacılar ve Genç Mezunlar</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-lg border border-cosmos-accent/40 bg-cosmos-cobalt/10 p-6 md:p-8 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-cosmos-accent">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    check_circle
                  </span>
                  <h3 className="font-display text-xl font-semibold text-star-primary">
                    Ağ Başvurunuz Alındı
                  </h3>
                </div>
                <p className="text-sm md:text-base text-star-secondary leading-relaxed">
                  Hoş geldin <strong className="text-star-primary">{submitted.fullName}</strong>.{' '}
                  <span className="font-mono text-cosmos-accent">{submitted.email}</span> adresinle{' '}
                  {submitted.university} ({submitted.department}) profili üzerinden{' '}
                  {submitted.interest.toLowerCase()} grubuna kaydedildin.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setFullName('');
                    setEmail('');
                    setUniversity('');
                  }}
                  className="self-start px-4 py-2 rounded-md border border-space-border-bright bg-space-surface-elevated text-sm font-medium text-star-primary hover:border-cosmos-accent transition-colors cursor-pointer"
                >
                  Yeni Kayıt Oluştur
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5" noValidate>
                <div className="flex flex-col gap-2">
                  <label htmlFor="join-name" className="text-sm font-medium text-star-primary">
                    Ad Soyad
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Örn. Zeynep Kaya"
                    className="w-full rounded-md border border-space-border bg-space-canvas px-4 py-2.5 text-sm text-star-primary placeholder:text-star-muted focus:border-cosmos-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="join-email" className="text-sm font-medium text-star-primary">
                    E-posta Adresi
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@universite.edu.tr"
                    className="w-full rounded-md border border-space-border bg-space-canvas px-4 py-2.5 text-sm text-star-primary placeholder:text-star-muted focus:border-cosmos-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="join-dept" className="text-sm font-medium text-star-primary">
                    Alan / Bölüm
                  </label>
                  <select
                    id="join-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-md border border-space-border bg-space-canvas px-4 py-2.5 text-sm text-star-primary focus:border-cosmos-accent focus:outline-none"
                  >
                    <option value="Kimya Mühendisliği">Kimya Mühendisliği</option>
                    <option value="Kimya">Kimya</option>
                    <option value="Biyokimya / Malzeme">Biyokimya / Malzeme</option>
                    <option value="Mezun / Sektör">Mezun / Sektör</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="join-uni" className="text-sm font-medium text-star-primary">
                    Üniversite / Sınıf
                  </label>
                  <input
                    id="join-uni"
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="Örn. İTÜ · 3. Sınıf"
                    className="w-full rounded-md border border-space-border bg-space-canvas px-4 py-2.5 text-sm text-star-primary placeholder:text-star-muted focus:border-cosmos-accent focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label htmlFor="join-interest" className="text-sm font-medium text-star-primary">
                    Öncelikli Katılım Amacı
                  </label>
                  <select
                    id="join-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-md border border-space-border bg-space-canvas px-4 py-2.5 text-sm text-star-primary focus:border-cosmos-accent focus:outline-none"
                  >
                    <option value="Akademik Destek ve Ders Notları">Akademik Destek ve Ders Notları</option>
                    <option value="Staj ve Kariyer Ağı Oluşturma">Staj ve Kariyer Ağı Oluşturma</option>
                    <option value="Proses ve Laboratuvar Projeleri">Proses ve Laboratuvar Projeleri</option>
                    <option value="Akran Mentorluğu Sunma">Akran Mentorluğu Sunma</option>
                  </select>
                </div>

                {formError && (
                  <div className="sm:col-span-2 rounded-md border border-rose-500/40 bg-rose-950/40 px-4 py-2.5 text-sm text-rose-200">
                    {formError}
                  </div>
                )}

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-md bg-cosmos-accent text-space-canvas font-semibold text-sm hover:bg-cosmos-accent-hover transition-colors duration-150 cursor-pointer"
                  >
                    chemunity Ağına Katıl
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
