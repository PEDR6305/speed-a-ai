import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import toppingsCounterImg from '../assets/images/self_service_toppings_counter_1795038150008.jpg';
import factoryProductionImg from '../assets/images/fabrica_media_acai_1795199871652.jpg';
import { useFirebase, SiteMediaSlotId } from '../contexts/FirebaseContext';

interface InstagramPost {
  slotId: SiteMediaSlotId;
  title: string;
  category: string;
  defaultImage: string;
  alt: string;
  defaultCaption: string;
}

export const InstagramSocialSection: React.FC = () => {
  const { siteMedia } = useFirebase();
  const instagramUrl = 'https://www.instagram.com/speedacaioficial/?hl=en';

  const posts: InstagramPost[] = [
    {
      slotId: 'insta_2',
      title: 'Balcão Self-Service em Posto da Mata',
      category: 'Loja Física',
      defaultImage: toppingsCounterImg,
      alt: 'Balcão de complementos self-service com frutas frescas, granola e chocolates',
      defaultCaption: '+50 sabores de açaís, cremes especiais e sorvetes com +60 complementos frescos.',
    },
    {
      slotId: 'insta_3',
      title: 'Produção em Fábrica Própria',
      category: 'Atacado & B2B',
      defaultImage: factoryProductionImg,
      alt: 'Produção industrial limpa em aço inox na fábrica da Speed Açaí',
      defaultCaption: 'Padronização sanitária e cremosidade garantida em lotes de caixas de 10L.',
    },
  ];

  return (
    <section id="galeria" className="pt-14 sm:pt-20 3xl:pt-24 pb-32 sm:pb-40 3xl:pb-48 bg-[#1c0330] text-white relative overflow-hidden">
      <div className="site-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-yellow-400">
              Galeria Oficial · @speedacaioficial
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Acompanhe a Speed Açaí no Instagram
            </h2>
            <p className="text-purple-200/90 text-sm sm:text-base max-w-2xl leading-relaxed">
              Novos sabores, combinações da loja self-service e bastidores da nossa linha de produção.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-amber-500 hover:brightness-110 text-white font-bold text-sm shadow-lg transition-all whitespace-nowrap shrink-0"
            >
              <Instagram className="w-5 h-5 shrink-0" />
              <span>Ver Instagram Oficial</span>
              <ExternalLink className="w-4 h-4 opacity-85 shrink-0" />
            </a>
          </div>
        </div>

        {/* Editorial Visual Grid (1 col mobile, 2 cols tablet/desktop & TV) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {posts.map((post) => {
            const customMedia = siteMedia[post.slotId];
            const displayImage = customMedia?.imageUrl || post.defaultImage;
            const displayCaption = customMedia?.caption || post.defaultCaption;

            return (
              <div
                key={post.slotId}
                className="bg-[#290747]/95 border border-purple-700/45 rounded-2xl overflow-hidden hover:border-yellow-400/55 transition-colors duration-200 group flex flex-col justify-between relative shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#290747] relative">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                    aria-label={post.title}
                  >
                    <img
                      src={displayImage}
                      alt={post.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="block w-full h-full object-cover"
                      style={{
                        objectPosition: `${customMedia?.posX ?? 50}% ${customMedia?.posY ?? 50}%`,
                      }}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#290747] via-[#1c0330]/35 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </a>

                  {post.category && (
                    <span className="absolute bottom-3 left-3 text-[11px] font-bold uppercase tracking-wider text-yellow-300 pointer-events-none">
                      {post.category}
                    </span>
                  )}
                </div>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 space-y-2 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-white font-extrabold text-base leading-snug group-hover:text-yellow-400 transition-colors">
                      {customMedia?.title || post.title}
                    </h3>
                    <p className="text-purple-200/85 text-xs sm:text-sm leading-relaxed">
                      {displayCaption}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-purple-800/60 flex items-center justify-between text-xs font-semibold text-purple-300 group-hover:text-white transition-colors">
                    <span>@speedacaioficial</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth Eased Atmospheric Fade into FAQContactSection */}
      <div
        className="absolute inset-x-0 -bottom-px h-36 sm:h-48 z-0 pointer-events-none section-fade-to-cream"
        aria-hidden="true"
      />
    </section>
  );
};
