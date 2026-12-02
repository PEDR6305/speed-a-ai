import React, { useState } from 'react';
import { Factory, TrendingUp, ShieldCheck, Truck, PhoneCall, Calculator, ChevronRight, CheckCircle2, CupSoda, Milk, BookmarkPlus } from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';

type ContainerType = 'copo' | 'garrafinha';
type ContainerSize = 300 | 500 | 700;

const CONTAINER_CONFIG: Record<
  ContainerType,
  {
    label: string;
    unitSingular: string;
    unitPlural: string;
    sizes: ContainerSize[];
    packagingCost: Record<ContainerSize, number>;
    priceRange: Record<ContainerSize, { min: number; max: number; defaultPrice: number }>;
  }
> = {
  copo: {
    label: 'Copo',
    unitSingular: 'copo',
    unitPlural: 'copos',
    sizes: [700, 500, 300],
    packagingCost: { 300: 0.45, 500: 0.65, 700: 0.85 },
    priceRange: {
      300: { min: 8, max: 25, defaultPrice: 12 },
      500: { min: 12, max: 35, defaultPrice: 18 },
      700: { min: 16, max: 45, defaultPrice: 24 },
    },
  },
  garrafinha: {
    label: 'Garrafinha',
    unitSingular: 'garrafinha',
    unitPlural: 'garrafinhas',
    sizes: [300, 500, 700],
    packagingCost: { 300: 1.1, 500: 1.4, 700: 1.75 },
    priceRange: {
      300: { min: 10, max: 28, defaultPrice: 15 },
      500: { min: 14, max: 38, defaultPrice: 22 },
      700: { min: 18, max: 50, defaultPrice: 28 },
    },
  },
};

const SERVING_ML_WITH_MARGIN: Record<ContainerSize, number> = {
  300: 320,
  500: 525,
  700: 735,
};

export const WholesaleB2BSection: React.FC = () => {
  const { saveQuote, setDrawerOpen, quotes, user } = useFirebase();
  const [packageType, setPackageType] = useState<'caixa10l' | 'base10l' | 'potes'>('caixa10l');
  const [containerType, setContainerType] = useState<ContainerType>('copo');
  const [containerSize, setContainerSize] = useState<ContainerSize>(300);
  const [quantity, setQuantity] = useState<number>(5);
  const [resellPricePerUnit, setResellPricePerUnit] = useState<number>(12);
  const [savingQuote, setSavingQuote] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const handleSelectContainer = (type: ContainerType, size: ContainerSize) => {
    setContainerType(type);
    setContainerSize(size);
    setResellPricePerUnit(CONTAINER_CONFIG[type].priceRange[size].defaultPrice);
  };

  const volumePerUnit = 10;
  const totalLiters = volumePerUnit * quantity;
  const mlPerServing = SERVING_ML_WITH_MARGIN[containerSize];
  const estimatedUnits = Math.floor((totalLiters * 1000) / mlPerServing);

  const productCostPerLiter =
    packageType === 'caixa10l' ? 14.5 : packageType === 'base10l' ? 11.8 : 15.8;
  const packagingCost = CONTAINER_CONFIG[containerType].packagingCost[containerSize];
  const estimatedCostPerUnit = (containerSize / 1000) * productCostPerLiter + packagingCost;

  const totalCost = Math.round(estimatedUnits * estimatedCostPerUnit);
  const totalRevenue = Math.round(estimatedUnits * resellPricePerUnit);
  const estimatedProfit = totalRevenue - totalCost;
  const profitMargin = totalRevenue > 0 ? Math.round((estimatedProfit / totalRevenue) * 100) : 0;

  const activeConfig = CONTAINER_CONFIG[containerType];
  const activePriceRange = activeConfig.priceRange[containerSize];

  const whatsappNumber = '5527997181310';
  const wholesaleMessage = encodeURIComponent(
    `Olá Speed Açaí! Gostaria de uma cotação no ATACADO para Caixas de 10L.\n\n` +
      `*Linha Desejada:* ${
        packageType === 'caixa10l'
          ? 'Caixas de 10L (Linha Açaí / Combinados / Cremes)'
          : packageType === 'base10l'
          ? 'Caixas de 10L Base Americana para MilkShake'
          : 'Potes para Revenda'
      }\n` +
      `*Quantidade Estimada:* ${quantity} caixas de 10L\n` +
      `*Simulação de Venda:* ${activeConfig.label} ${containerSize}ml (~${estimatedUnits} ${activeConfig.unitPlural})\n` +
      `*Região:* Posto da Mata e Região\n\n` +
      `Por favor, me envie a tabela oficial de preços direto da fábrica!`
  );

  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Caixas de 10L Padronizadas',
      description:
        'Caixas herméticas de 10 litros com rigoroso padrão sanitário e a máxima cremosidade garantida da fábrica.',
    },
    {
      icon: TrendingUp,
      title: 'Alta Margem de Lucro',
      description:
        'Preços competitivos direto da fábrica para garantir rentabilidade superior nas suas vendas no varejo.',
    },
    {
      icon: Truck,
      title: 'Entregas no Extremo Sul Baiano',
      description:
        'Distribuição programada com acondicionamento térmico perfeito para Posto da Mata e municípios vizinhos.',
    },
  ];

  return (
    <section
      id="atacado"
      className="pt-12 sm:pt-16 3xl:pt-20 pb-28 sm:pb-36 3xl:pb-44 bg-gradient-to-b from-[#3b0764] via-purple-900 to-[#3b0764] text-white relative overflow-hidden"
    >
      <div className="site-container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-6 sm:mb-8">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-yellow-400">
            Fábrica Própria · Atacado & Revenda em Caixas de 10L
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Abasteça Seu Negócio Direto da Fábrica
          </h2>
          <p className="text-base sm:text-lg text-purple-100/90 font-medium leading-relaxed">
            Caixas de 10 litros com açaí cremoso, cremes especiais e sorvetes para lanchonetes, sorveterias, açaitarias e revendedores.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-purple-900/55 border border-purple-700/60 rounded-2xl p-4 sm:p-5 space-y-2 backdrop-blur-md"
              >
                <div className="p-2 bg-yellow-400 text-purple-950 rounded-xl w-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-purple-100/85 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* B2B Simulator & Quote Request Box */}
        <div className="bg-white text-slate-900 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-2xl border border-yellow-400/25 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-purple-100 text-purple-950 shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Simulador de Lucro (Caixas de 10L)
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Calcule uma estimativa de rendimento por caixa de 10 litros para o seu estabelecimento
                </p>
              </div>
            </div>

            {/* Selection Options */}
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Linha de Produtos em Caixa de 10L
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPackageType('caixa10l')}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      packageType === 'caixa10l'
                        ? 'bg-purple-950 text-white border-purple-950 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Linha Açaí & Cremes 10L
                  </button>
                  <button
                    type="button"
                    onClick={() => setPackageType('base10l')}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      packageType === 'base10l'
                        ? 'bg-purple-950 text-white border-purple-950 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Base MilkShake 10L
                  </button>
                  <button
                    type="button"
                    onClick={() => setPackageType('potes')}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      packageType === 'potes'
                        ? 'bg-purple-950 text-white border-purple-950 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Potes Selados
                  </button>
                </div>
              </div>

              {/* Container Type & Size Selector (Copo 700/500/300 & Garrafinha 300/500/700) */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Formato e Tamanho de Venda (ml)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Copo */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700 uppercase tracking-wide">
                      <CupSoda className="w-4 h-4 text-purple-900 shrink-0" />
                      <span>Copo</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {CONTAINER_CONFIG.copo.sizes.map((size) => {
                        const isSelected = containerType === 'copo' && containerSize === size;
                        return (
                          <button
                            key={`copo-${size}`}
                            type="button"
                            onClick={() => handleSelectContainer('copo', size)}
                            className={`min-h-[42px] py-2 px-2 rounded-lg text-xs font-bold border transition-all tabular-nums ${
                              isSelected
                                ? 'bg-purple-950 text-white border-purple-950 shadow-sm'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50'
                            }`}
                          >
                            {size} ml
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Garrafinha */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700 uppercase tracking-wide">
                      <Milk className="w-4 h-4 text-purple-900 shrink-0" />
                      <span>Garrafinha</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {CONTAINER_CONFIG.garrafinha.sizes.map((size) => {
                        const isSelected = containerType === 'garrafinha' && containerSize === size;
                        return (
                          <button
                            key={`garrafinha-${size}`}
                            type="button"
                            onClick={() => handleSelectContainer('garrafinha', size)}
                            className={`min-h-[42px] py-2 px-2 rounded-lg text-xs font-bold border transition-all tabular-nums ${
                              isSelected
                                ? 'bg-purple-950 text-white border-purple-950 shadow-sm'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50'
                            }`}
                          >
                            {size} ml
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Slider Quantity */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-slate-800 gap-2">
                  <span>Quantidade de Caixas de 10L</span>
                  <span className="text-purple-950 text-base font-black tabular-nums whitespace-nowrap">
                    {quantity} caixa(s)
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  aria-label="Quantidade de Caixas de 10L"
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-900"
                />
              </div>

              {/* Price resale per unit slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-slate-800 gap-2">
                  <span>
                    Preço Médio de Venda ({activeConfig.label} {containerSize}ml)
                  </span>
                  <span className="text-purple-950 text-base font-black tabular-nums whitespace-nowrap">
                    R$ {resellPricePerUnit},00
                  </span>
                </div>
                <input
                  type="range"
                  min={activePriceRange.min}
                  max={activePriceRange.max}
                  value={resellPricePerUnit}
                  onChange={(e) => setResellPricePerUnit(Number(e.target.value))}
                  aria-label="Preço médio de venda por unidade"
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-900"
                />
              </div>
            </div>

            <div className="pt-1 flex items-start sm:items-center gap-2 text-xs font-semibold text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Valores estimados com base no rendimento por litro da caixa de 10L e embalagem ({activeConfig.unitSingular} {containerSize}ml).
              </span>
            </div>
          </div>

          {/* Result Card & CTA */}
          <div className="lg:col-span-5 bg-purple-950 text-white p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl border border-purple-800">
            <div className="border-b border-purple-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                Estimativa de Retorno ({activeConfig.label} {containerSize}ml)
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white mt-1 tabular-nums">
                R$ {estimatedProfit.toLocaleString('pt-BR')}{' '}
                <span className="text-xs text-purple-300 font-normal">lucro estimado</span>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-1.5 border-b border-purple-900 gap-2">
                <span className="text-purple-300">Volume Total (Caixas 10L)</span>
                <span className="font-bold text-white tabular-nums">{totalLiters} Litros</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-purple-900 gap-2">
                <span className="text-purple-300">
                  Rendimento ({activeConfig.label} {containerSize}ml)
                </span>
                <span className="font-bold text-white tabular-nums">
                  ~{estimatedUnits} {activeConfig.unitPlural}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-purple-900 gap-2">
                <span className="text-purple-300">Custo Médio por Unidade</span>
                <span className="font-bold text-white tabular-nums">
                  R$ {estimatedCostPerUnit.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-purple-900 gap-2">
                <span className="text-purple-300">Faturamento Bruto Estimado</span>
                <span className="font-bold text-emerald-400 tabular-nums">
                  R$ {totalRevenue.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex justify-between py-1.5 gap-2">
                <span className="text-purple-300">Margem Estimada</span>
                <span className="font-bold text-yellow-400 tabular-nums">~{profitMargin}%</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${wholesaleMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] py-3.5 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-purple-950 font-black text-sm text-center shadow-lg transition-all flex items-center justify-center gap-2 group"
              >
                <PhoneCall className="w-4 h-4 text-purple-950 shrink-0" />
                <span>Fale Conosco</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={savingQuote}
                  onClick={async () => {
                    setSavingQuote(true);
                    setSavedFeedback(false);
                    try {
                      const lineName =
                        packageType === 'caixa10l'
                          ? 'Açaí & Cremes 10L'
                          : packageType === 'base10l'
                          ? 'Base MilkShake 10L'
                          : 'Potes Selados';
                      const id = await saveQuote({
                        quoteType: 'atacado_simulador',
                        title: `Simulação ${quantity}x ${lineName} (${activeConfig.label} ${containerSize}ml)`,
                        packageType,
                        containerType,
                        containerSizeMl: containerSize,
                        boxesQuantity: quantity,
                        estimatedProfitBrl: estimatedProfit,
                        notes: `Rendimento ~${estimatedUnits} ${activeConfig.unitPlural} | Preço médio R$ ${resellPricePerUnit},00 | Margem ~${profitMargin}%`,
                        status: 'salva',
                      });
                      if (id) {
                        setSavedFeedback(true);
                        setTimeout(() => setSavedFeedback(false), 3500);
                      }
                    } finally {
                      setSavingQuote(false);
                    }
                  }}
                  className="min-h-[44px] py-2.5 px-3 rounded-xl bg-purple-900 hover:bg-purple-800 disabled:opacity-60 text-white font-bold text-xs border border-purple-700 transition-colors flex items-center justify-center gap-1.5"
                >
                  <BookmarkPlus className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>{savingQuote ? 'Salvando...' : savedFeedback ? 'Simulação Salva' : 'Salvar Simulação'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="min-h-[44px] py-2.5 px-3 rounded-xl bg-purple-900/60 hover:bg-purple-900 text-purple-200 hover:text-white font-bold text-xs border border-purple-800 transition-colors flex items-center justify-center gap-1.5 tabular-nums"
                >
                  <span>{user ? `Minhas Cotações (${quotes.length})` : 'Área do Cliente'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Eased Atmospheric Fade into StoreLocationSection */}
      <div
        className="absolute inset-x-0 -bottom-px h-36 sm:h-48 z-0 pointer-events-none section-fade-to-cream"
        aria-hidden="true"
      />
    </section>
  );
};
