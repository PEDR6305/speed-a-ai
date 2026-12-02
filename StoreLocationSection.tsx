import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Navigation,
  Store,
  Factory,
  PhoneCall,
  Compass,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import toppingsCounterImg from '../assets/images/self_service_toppings_counter_1795038150008.jpg';
import acaiNinhoMorangoImg from '../assets/images/acai_bowl_ninho_morango_1795038132344.jpg';
import cupuacuDuetImg from '../assets/images/acai_cupuacu_duet_cup_1795038134140.jpg';
import lojaTeixeiraImg from '../assets/images/loja_teixeira_acai_1795220573494.jpg';
import lojaTurmalinaImg from '../assets/images/loja_turmalina_acai_1795220574308.jpg';
import factoryProductionImg from '../assets/images/fabrica_media_acai_1795199871652.jpg';
import factorySecondAngleImg from '../assets/images/fabrica_embalagem_acai_1795220574154.jpg';
import { useFirebase, EXTRA_MEDIA_SLOTS, SiteMediaSlotId } from '../contexts/FirebaseContext';

type CityUnitId = 'posto_da_mata' | 'teixeira' | 'turmalina';

interface UnitPhotoSlide {
  slotId: SiteMediaSlotId;
  defaultImage: string;
  defaultAlt: string;
}

interface CityUnitConfig {
  id: CityUnitId;
  shortLabel: string;
  fullName: string;
  stateLabel: string;
  address: string;
  hours: string;
  mapsUrl: string;
  slides: UnitPhotoSlide[];
}

const CITY_UNITS: CityUnitConfig[] = [
  {
    id: 'posto_da_mata',
    shortLabel: 'Posto da Mata · BA',
    fullName: 'Posto da Mata — Bahia',
    stateLabel: 'Bahia · Matriz',
    address: 'Posto da Mata, Nova Viçosa — BA, CEP 45930-000',
    hours: 'Segunda a Domingo · 13:00h às 22:30h',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Speed+Acai+no+Kilo+Posto+da+Mata+Bahia',
    slides: [
      {
        slotId: 'loja_self_service',
        defaultImage: toppingsCounterImg,
        defaultAlt: 'Unidade Speed Açaí em Posto da Mata - Bahia',
      },
      {
        slotId: 'loja_self_service_2',
        defaultImage: acaiNinhoMorangoImg,
        defaultAlt: 'Açaí cremoso na unidade de Posto da Mata - Bahia',
      },
    ],
  },
  {
    id: 'teixeira',
    shortLabel: 'Teixeira · BA',
    fullName: 'Teixeira de Freitas — Bahia',
    stateLabel: 'Bahia',
    address: 'Teixeira de Freitas — Bahia',
    hours: 'Segunda a Domingo · 13:00h às 22:30h',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Speed+Acai+Teixeira+de+Freitas+Bahia',
    slides: [
      {
        slotId: 'loja_teixeira',
        defaultImage: lojaTeixeiraImg,
        defaultAlt: 'Unidade Speed Açaí em Teixeira de Freitas - Bahia',
      },
      {
        slotId: 'loja_teixeira_2',
        defaultImage: toppingsCounterImg,
        defaultAlt: 'Balcão de complementos em Teixeira de Freitas - Bahia',
      },
    ],
  },
  {
    id: 'turmalina',
    shortLabel: 'Turmalina · MG',
    fullName: 'Turmalina — Minas Gerais',
    stateLabel: 'Minas Gerais',
    address: 'Turmalina — Minas Gerais',
    hours: 'Segunda a Domingo · 13:00h às 22:30h',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Speed+Acai+Turmalina+Minas+Gerais',
    slides: [
      {
        slotId: 'loja_turmalina',
        defaultImage: lojaTurmalinaImg,
        defaultAlt: 'Unidade Speed Açaí em Turmalina - Minas Gerais',
      },
      {
        slotId: 'loja_turmalina_2',
        defaultImage: cupuacuDuetImg,
        defaultAlt: 'Sabores e complementos em Turmalina - Minas Gerais',
      },
    ],
  },
];

export const StoreLocationSection: React.FC = () => {
  const { siteMedia } = useFirebase();
  const [selectedCity, setSelectedCity] = useState<CityUnitId>('posto_da_mata');
  const [unitSlideIndex, setUnitSlideIndex] = useState(0);
  const [factorySlideIndex, setFactorySlideIndex] = useState(0);

  const factoryMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Fabrica+Speed+Acai+Posto+da+Mata+Bahia';

  const whatsappNumber = '5527997181310';
  const factoryWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Olá Speed Açaí! Gostaria de falar sobre fornecimento e atacado direto da fábrica.'
  )}`;

  const activeUnit = CITY_UNITS.find((u) => u.id === selectedCity) ?? CITY_UNITS[0];
  const safeUnitSlideIndex = unitSlideIndex % activeUnit.slides.length;
  const currentUnitSlide = activeUnit.slides[safeUnitSlideIndex];
  const currentUnitMedia = siteMedia[currentUnitSlide.slotId];
  const currentUnitPhoto = currentUnitMedia?.imageUrl || currentUnitSlide.defaultImage;

  const factorySlides: UnitPhotoSlide[] = [
    {
      slotId: 'fabrica_propria',
      defaultImage: factoryProductionImg,
      defaultAlt: 'Área de produção da Fábrica Speed Açaí com maquinário em inox e equipe',
    },
    {
      slotId: 'fabrica_2',
      defaultImage: factorySecondAngleImg,
      defaultAlt: 'Câmara fria e envase de caixas 10L na Fábrica Speed Açaí',
    },
    ...(siteMedia.fabrica_3?.imageUrl
      ? [
          {
            slotId: 'fabrica_3' as SiteMediaSlotId,
            defaultImage: factoryProductionImg,
            defaultAlt: 'Produção e armazenamento na Fábrica Speed Açaí',
          },
        ]
      : []),
  ];

  const safeFactorySlideIndex = factorySlideIndex % factorySlides.length;
  const currentFactorySlide = factorySlides[safeFactorySlideIndex];
  const currentFactoryMedia = siteMedia[currentFactorySlide.slotId];
  const currentFactoryPhoto = currentFactoryMedia?.imageUrl || currentFactorySlide.defaultImage;

  const extraPhotos = EXTRA_MEDIA_SLOTS.map((slotId) => siteMedia[slotId]).filter(
    (item): item is NonNullable<typeof item> => Boolean(item && item.imageUrl)
  );

  const handleSelectCity = (cityId: CityUnitId) => {
    setSelectedCity(cityId);
    setUnitSlideIndex(0);
  };

  const handlePrevUnitSlide = () => {
    setUnitSlideIndex((prev) => (prev - 1 + activeUnit.slides.length) % activeUnit.slides.length);
  };

  const handleNextUnitSlide = () => {
    setUnitSlideIndex((prev) => (prev + 1) % activeUnit.slides.length);
  };

  const handlePrevFactorySlide = () => {
    setFactorySlideIndex((prev) => (prev - 1 + factorySlides.length) % factorySlides.length);
  };

  const handleNextFactorySlide = () => {
    setFactorySlideIndex((prev) => (prev + 1) % factorySlides.length);
  };

  return (
    <section id="loja" className="pt-12 sm:pt-16 3xl:pt-20 pb-28 sm:pb-36 3xl:pb-44 bg-[#FAF8FC] relative overflow-hidden">
      <div className="site-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-11">
          <div className="text-left max-w-3xl space-y-3">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-purple-800">
              Bahia & Minas Gerais
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-purple-950 tracking-tight">
              Nossas Unidades
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
              Escolha a unidade mais próxima de você ou conheça a nossa fábrica preparada para abastecer toda a região.
            </p>
          </div>
        </div>

        {/* Units Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 3xl:gap-10 items-stretch">
          {/* Unit 1: Nossas Unidades (Teixeira BA, Posto da Mata BA, Turmalina MG) */}
          <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
            <div>
              {/* Unit Carousel Photo Banner */}
              <div className="aspect-[16/9] w-full bg-purple-950 relative overflow-hidden">
                <img
                  src={currentUnitPhoto}
                  alt={currentUnitMedia?.caption || currentUnitSlide.defaultAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block w-full h-full object-cover transition-opacity duration-300"
                  style={{
                    objectPosition: `${currentUnitMedia?.posX ?? 50}% ${currentUnitMedia?.posY ?? 50}%`,
                  }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Side Arrows for Store Photos */}
                <button
                  type="button"
                  onClick={handlePrevUnitSlide}
                  aria-label="Foto anterior da unidade"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-slate-950/75 hover:bg-yellow-400 text-white hover:text-purple-950 border border-white/25 flex items-center justify-center shadow-md transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextUnitSlide}
                  aria-label="Próxima foto da unidade"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-slate-950/75 hover:bg-yellow-400 text-white hover:text-purple-950 border border-white/25 flex items-center justify-center shadow-md transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Active Unit Badge & Dots */}
                <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-lg bg-slate-950/80 text-yellow-300 text-xs font-bold border border-white/15">
                    {activeUnit.fullName}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {activeUnit.slides.map((slide, idx) => (
                      <span
                        key={slide.slotId}
                        className={`h-2 rounded-full transition-all ${
                          idx === safeUnitSlideIndex ? 'w-5 bg-yellow-400' : 'w-2 bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <div className="space-y-4 border-b border-slate-200 pb-5">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-yellow-400 text-purple-950 rounded-2xl shrink-0">
                      <Store className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        {activeUnit.stateLabel} · Aberta Todos os Dias
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        Nossas Unidades
                      </h3>
                    </div>
                  </div>

                  {/* 3 City Selector Options */}
                  <div
                    role="tablist"
                    aria-label="Selecionar cidade da unidade"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1"
                  >
                    {CITY_UNITS.map((unit) => {
                      const isActive = unit.id === selectedCity;
                      return (
                        <button
                          key={unit.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleSelectCity(unit.id)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all text-center ${
                            isActive
                              ? 'bg-purple-950 text-yellow-400 border-purple-950 shadow-sm'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-purple-50 hover:border-purple-300'
                          }`}
                        >
                          {unit.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Monte o seu açaí do seu jeito no nosso balcão self-service. +50 opções entre açaís, cremes e sorvetes artesanais e +60 complementos frescos à sua escolha.
                </p>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-purple-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-slate-900">Unidade Selecionada</strong>
                      <span>{activeUnit.address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-purple-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-slate-900">Horário de Funcionamento</strong>
                      <span className="tabular-nums">{activeUnit.hours}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Store Footer: Maps ONLY (no WhatsApp button for store options) */}
            <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-slate-200">
              <a
                href={activeUnit.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-purple-950 hover:bg-purple-900 text-white font-bold text-sm text-center shadow-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Abrir no Google Maps</span>
              </a>
            </div>
          </div>

          {/* Unit 2: Fábrica */}
          <div
            id="fabrica"
            className="bg-purple-950 text-white rounded-3xl overflow-hidden shadow-xl border border-purple-800/80 flex flex-col justify-between"
          >
            <div>
              {/* Factory Carousel Photo Banner */}
              <div className="aspect-[16/9] w-full bg-purple-950 relative overflow-hidden">
                <img
                  src={currentFactoryPhoto}
                  alt={currentFactoryMedia?.caption || currentFactorySlide.defaultAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block w-full h-full object-cover transition-opacity duration-300"
                  style={{
                    objectPosition: `${currentFactoryMedia?.posX ?? 50}% ${currentFactoryMedia?.posY ?? 50}%`,
                  }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-950/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Side Arrows for Factory Photos */}
                <button
                  type="button"
                  onClick={handlePrevFactorySlide}
                  aria-label="Foto anterior da fábrica"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-slate-950/75 hover:bg-yellow-400 text-white hover:text-purple-950 border border-white/25 flex items-center justify-center shadow-md transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextFactorySlide}
                  aria-label="Próxima foto da fábrica"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-slate-950/75 hover:bg-yellow-400 text-white hover:text-purple-950 border border-white/25 flex items-center justify-center shadow-md transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Factory Slide Dots */}
                <div className="absolute bottom-3 right-4 z-10 flex items-center gap-1.5 pointer-events-none">
                  {factorySlides.map((slide, idx) => (
                    <span
                      key={slide.slotId}
                      className={`h-2 rounded-full transition-all ${
                        idx === safeFactorySlideIndex ? 'w-5 bg-yellow-400' : 'w-2 bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                {currentFactoryMedia?.caption && (
                  <p className="absolute bottom-3 left-4 right-20 z-10 text-xs font-semibold text-yellow-200 drop-shadow">
                    {currentFactoryMedia.caption}
                  </p>
                )}
              </div>

              <div className="relative z-10 bg-purple-950 p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between border-b border-purple-800 pb-5 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-yellow-400 text-purple-950 rounded-2xl shrink-0">
                      <Factory className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                        Atacado & Distribuição
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                        Fábrica
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-purple-100/90 text-sm sm:text-base leading-relaxed">
                  Equipamentos industriais, câmaras frias e controle sanitário rigoroso para produzir e abastecer revendedores com textura e cremosidade uniformes.
                </p>

                <div className="space-y-4 text-sm text-purple-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-white">Localização do Polo Fabril</strong>
                      <span>Posto da Mata - BA · Atendimento a toda a região e divisa</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Compass className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-white">Modalidades de Fornecimento</strong>
                      <span>Caixas de 10L, 20L e Potes Selados para Revenda</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-purple-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={factoryMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] py-3 px-4 rounded-xl bg-purple-900 hover:bg-purple-800 text-white font-bold text-sm text-center border border-purple-700 shadow-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Ver Fábrica no Mapa</span>
              </a>

              <a
                href={factoryWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-purple-950 font-black text-sm text-center shadow-md transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-purple-950 shrink-0" />
                <span>Fale Conosco</span>
              </a>
            </div>
          </div>
        </div>

        {/* Extra Real Store Photos Grid */}
        {extraPhotos.length > 0 && (
          <div className="mt-10 sm:mt-12 space-y-5">
            <h3 className="text-xl sm:text-2xl font-extrabold text-purple-950">
              Mais Fotos da Nossa Estrutura
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {extraPhotos.map((photo) => (
                <div
                  key={photo.slotId}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-purple-950 relative overflow-hidden">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title || photo.caption || 'Foto Speed Açaí'}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="block w-full h-full object-cover"
                      style={{
                        objectPosition: `${photo.posX ?? 50}% ${photo.posY ?? 50}%`,
                      }}
                    />
                  </div>
                  {(photo.title || photo.caption) && (
                    <div className="p-4 space-y-1">
                      {photo.title && (
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                          {photo.title}
                        </h4>
                      )}
                      {photo.caption && (
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                          {photo.caption}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Smooth Eased Atmospheric Fade into InstagramSocialSection */}
      <div
        className="absolute inset-x-0 -bottom-px h-36 sm:h-48 z-0 pointer-events-none section-fade-to-velvet"
        aria-hidden="true"
      />
    </section>
  );
};
