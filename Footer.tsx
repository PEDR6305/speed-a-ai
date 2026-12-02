import React from 'react';
import { SpeedAcaiLogo } from './SpeedAcaiLogo';
import {
  Instagram,
  PhoneCall,
  MapPin,
  BookmarkCheck,
  Clock,
  Navigation,
  CheckCircle2,
  Handshake,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { setDrawerOpen, user, quotes } = useFirebase();

  const whatsappNumber = '5527997181310';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Olá Speed Açaí! Gostaria de mais informações.'
  )}`;
  const franchiseWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Olá Speed Açaí! Tenho interesse em ser um franqueado da marca.'
  )}`;
  const instagramUrl = 'https://www.instagram.com/speedacaioficial/?hl=en';
  const storeMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Speed+Acai+no+Kilo+Posto+da+Mata+Bahia';
  const factoryMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Fabrica+Speed+Acai+Posto+da+Mata+Bahia';

  const navLinks = [
    { label: 'Início', id: 'inicio' },
    { label: 'Nossa História (2019)', id: 'sobre' },
    { label: 'Simulador de Lucro 10L', id: 'atacado' },
    { label: 'Nossas Unidades & Fábrica', id: 'loja' },
    { label: 'Galeria Instagram', id: 'galeria' },
    { label: 'Dúvidas & Contato', id: 'contato' },
  ];

  const highlights = [
    '+50 sabores de açaís, cremes e sorvetes',
    '+60 opções de complementos e frutas frescas',
    'Linha Zero Açúcar e opções Fits',
    'Caixas de 10L, 20L e potes selados',
    'Fábrica própria com padrão sanitário',
    'Atendimento no varejo e atacado B2B',
  ];

  return (
    <footer className="bg-[#3b0764] text-white pt-10 sm:pt-14 pb-10 relative overflow-hidden">
      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-purple-900">
          {/* Column 1: Brand & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2.5">
              <SpeedAcaiLogo
                size="md"
                isDarkBg={true}
                className="!w-32 !h-32 sm:!w-36 sm:!h-36"
              />
              <span className="block text-xs font-bold text-yellow-400 uppercase tracking-widest pt-1">
                Cremosidade Imbatível desde 2019 · Posto da Mata - BA
              </span>
            </div>

            <p className="text-purple-200 text-sm leading-relaxed max-w-sm">
              Referência regional na produção e comercialização de açaís cremosos, cremes especiais e sorvetes artesanais para famílias, lanchonetes e revendedores.
            </p>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-purple-900/75 border border-purple-800 text-xs font-bold text-yellow-300">
              <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
              <span className="tabular-nums">Loja Self-Service: Seg a Dom · 13:00h às 22:30h</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-purple-900 text-yellow-400 hover:text-white hover:bg-pink-600 transition-colors inline-flex items-center justify-center gap-2 text-xs font-bold"
                aria-label="Instagram Oficial"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>@speedacaioficial</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-colors inline-flex items-center justify-center gap-2 text-xs font-bold"
                aria-label="Fale Conosco"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Fale Conosco</span>
              </a>
              <a
                href={franchiseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white hover:bg-purple-50 text-purple-900 transition-all inline-flex items-center justify-center gap-2 text-sm sm:text-base font-black tracking-tight btn-led-pulse ring-2 ring-yellow-300"
              >
                <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-95" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 led-dot-blink" />
                </span>
                <Handshake className="w-4 h-4 text-purple-900 shrink-0" />
                <span>Seja um Franqueado</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm text-purple-200">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="inline-block py-1 hover:text-yellow-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Differentials & Supply */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider">
              Nossas Linhas & Atacado
            </h4>
            <ul className="space-y-2.5 text-sm text-purple-200">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Units, Maps & Saved Quotes */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider">
              Localização & Atendimento
            </h4>
            <div className="space-y-3 text-sm text-purple-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-1" />
                <span>Posto da Mata (BA), Teixeira de Freitas (BA) e Turmalina (MG)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-yellow-400 shrink-0 mt-1" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-400 transition-colors font-semibold tabular-nums"
                >
                  Fale Conosco: (27) 99718-1310
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-0.5">
                <a
                  href={storeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-900 hover:bg-purple-800 text-xs font-bold text-white border border-purple-700 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                  <span>Mapa da Loja</span>
                </a>
                <a
                  href={factoryMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-900 hover:bg-purple-800 text-xs font-bold text-white border border-purple-700 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                  <span>Mapa da Fábrica</span>
                </a>
              </div>

              <div className="p-3.5 bg-purple-900/60 rounded-xl border border-purple-800 text-xs font-medium text-yellow-100 leading-relaxed space-y-2">
                <p>
                  Loja física self-service (consumo no local ou retirada) e atacado direto da fábrica para toda a região.
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 text-yellow-400 hover:text-yellow-300 font-bold underline underline-offset-4 transition-colors tabular-nums"
                >
                  <BookmarkCheck className="w-4 h-4 shrink-0" />
                  <span>
                    {user
                      ? `Minhas Cotações Salvas (${quotes.length})`
                      : 'Acessar Cotações Salvas'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-300 gap-3 text-center sm:text-left">
          <p className="tabular-nums">
            © 2019 - 2026 Speed Açaí. Todos os direitos reservados. Posto da Mata - BA.
          </p>

          <span className="text-purple-200 font-semibold">
            Speed Açaí Cremoso · Fábrica Própria & Loja Self-Service
          </span>
        </div>
      </div>
    </footer>
  );
};
