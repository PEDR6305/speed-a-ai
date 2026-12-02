import React from 'react';
import { Award, Factory, Store, ShieldCheck, HeartHandshake, CheckCircle2, Handshake, MapPin } from 'lucide-react';
import postoDaMataImg from '../assets/images/posto_da_mata_bahia_1795220574047.jpg';
import nossaHistoriaVideo from '../assets/videos/nossa_historia_posto_da_mata.mp4';
import { useFirebase } from '../contexts/FirebaseContext';
import { resolveStoryMedia } from '../utils/videoMedia';

export const AboutSection: React.FC = () => {
  const { siteMedia } = useFirebase();

  const rawHistoriaUrl = siteMedia.historia_posto_mata?.imageUrl || nossaHistoriaVideo;
  const resolvedHistoria = resolveStoryMedia(rawHistoriaUrl);
  const postoCaption = siteMedia.historia_posto_mata?.caption;

  const whatsappNumber = '5527997181310';
  const franchiseWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Olá Speed Açaí! Tenho interesse em saber mais sobre como ser um franqueado da marca.'
  )}`;

  const pillars = [
    {
      icon: Factory,
      title: 'Fábrica Própria',
      description:
        'Produção com rigoroso controle sanitário, padronização de textura e escala industrial para atender todo o atacado.',
    },
    {
      icon: Store,
      title: 'Loja Self-Service',
      description:
        'Ambiente acolhedor em Posto da Mata para você montar seu açaí no seu estilo com +60 complementos.',
    },
    {
      icon: HeartHandshake,
      title: 'Atacado & Varejo',
      description:
        'Atendimento especializado para lanchonetes, açaitarias, restaurantes, supermercados e revendedores B2B.',
    },
    {
      icon: Award,
      title: 'Qualidade Selecionada',
      description:
        'Polpa de açaí selecionada e formulações próprias desenvolvidas para entregar cremosidade uniforme.',
    },
  ];

  return (
    <section id="sobre" className="pt-12 sm:pt-16 3xl:pt-20 pb-28 sm:pb-36 3xl:pb-44 bg-[#FAF8FC] relative overflow-hidden">
      <div className="site-container relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-11">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-purple-800">
            Tradição & Qualidade · Desde 2019
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-purple-950 tracking-tight leading-tight">
            Nossa História e Compromisso com a Excelência
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Nascida em Posto da Mata, Bahia, a Speed Açaí tornou-se referência regional em açaís cremosos, cremes especiais e sorvetes artesanais.
          </p>
        </div>

        {/* Content Grid: Posto da Mata Video Showcase Card + Editorial Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Column 1: Posto da Mata - Bahia Video Card + Seja um Franqueado */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-purple-950 rounded-3xl text-white shadow-xl border border-purple-800/70 overflow-hidden">
            <div className="aspect-[16/10] lg:aspect-[4/3] w-full bg-purple-950 relative overflow-hidden">
              {resolvedHistoria.kind === 'video' ? (
                <video
                  key={resolvedHistoria.src}
                  src={resolvedHistoria.src}
                  poster={!siteMedia.historia_posto_mata?.imageUrl ? postoDaMataImg : undefined}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={postoCaption || 'Vídeo da Speed Açaí em Posto da Mata, Bahia'}
                  className="block w-full h-full object-cover"
                />
              ) : resolvedHistoria.kind === 'iframe' ? (
                <iframe
                  key={resolvedHistoria.src}
                  src={resolvedHistoria.src}
                  title={postoCaption || 'Vídeo da Speed Açaí em Posto da Mata, Bahia'}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="block w-full h-full border-0"
                />
              ) : (
                <>
                  <img
                    src={resolvedHistoria.src}
                    alt={postoCaption || 'Cidade de Posto da Mata, Nova Viçosa - Bahia, onde nasceu a Speed Açaí'}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block w-full h-full object-cover"
                    style={{
                      objectPosition: `${siteMedia.historia_posto_mata?.posX ?? 50}% ${siteMedia.historia_posto_mata?.posY ?? 50}%`,
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-950/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </>
              )}
            </div>

            <div className="relative z-10 bg-purple-950 p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-6 text-center">
              <div className="space-y-2.5">
                <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-yellow-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Posto da Mata · Bahia</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Da Bahia para Toda a Região
                </h3>
                <p className="text-purple-100 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
                  {postoCaption ||
                    'Nossa história começou em Posto da Mata (BA), levando estrutura completa de fábrica própria e lojas acolhedoras para toda a família.'}
                </p>
              </div>

              <div className="space-y-4 border-t border-purple-800/80 pt-5">
                <div className="flex items-center justify-center gap-2 text-yellow-300 text-xs sm:text-sm font-bold">
                  <ShieldCheck className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Cremosidade Padrão de Fábrica</span>
                </div>

                <a
                  href={franchiseWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-purple-50 text-purple-900 font-black text-base sm:text-lg tracking-tight btn-led-pulse ring-2 ring-yellow-300 transition-colors duration-200 flex items-center justify-center gap-2.5"
                >
                  <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-95" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 led-dot-blink" />
                  </span>
                  <Handshake className="w-5 h-5 text-purple-900 shrink-0" />
                  <span>Seja um Franqueado</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Narrative & Unified Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                Sabor Inesquecível e Ingredientes Selecionados
              </h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                Fundada em 2019 com o objetivo de entregar padrão superior, a <strong className="text-purple-950">Speed Açaí</strong> conquistou moradores e visitantes de Posto da Mata e região.
              </p>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                Com <strong className="text-purple-950 tabular-nums">+50 sabores</strong> de açaís, cremes e sorvetes e <strong className="text-purple-950 tabular-nums">+60 opções</strong> de complementos, atendemos tanto nas lojas quanto no fornecimento no atacado.
              </p>
            </div>

            {/* Cohesive 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-4 transition-all duration-200 hover:border-purple-300 hover:shadow-md"
                  >
                    <div className="p-2.5 rounded-xl bg-purple-950 text-yellow-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base sm:text-lg mb-1">
                        {pillar.title}
                      </h4>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Checklist items */}
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-slate-700 border-t border-slate-200">
              <div className="flex items-center gap-2 pt-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Conservantes Nocivos</span>
              </div>
              <div className="flex items-center gap-2 pt-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Textura Suave e Homogênea</span>
              </div>
              <div className="flex items-center gap-2 pt-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Opções Fits e Zero Açúcar</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Eased Atmospheric Fade into WholesaleB2BSection */}
      <div
        className="absolute inset-x-0 -bottom-px h-36 sm:h-48 z-0 pointer-events-none section-fade-to-acai"
        aria-hidden="true"
      />
    </section>
  );
};
