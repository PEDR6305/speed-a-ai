import React, { useState, useEffect } from 'react';
import { SpeedAcaiLogo } from './SpeedAcaiLogo';
import { PhoneCall, Menu, X, Handshake } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 36;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'História', href: '#sobre' },
    { label: 'Simulador', href: '#atacado' },
    { label: 'Unidades', href: '#loja' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = href.replace('#', '');
    onNavigate(target);
  };

  const whatsappNumber = '5527997181310';
  const whatsappMessage = encodeURIComponent(
    'Olá Speed Açaí! Vim pelo site e gostaria de falar com a equipe.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  const franchiseWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Olá Speed Açaí! Tenho interesse em saber mais sobre como ser um franqueado.'
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transform-gpu transition-[background-color,border-color,box-shadow] duration-300 py-2.5 sm:py-3 ${
        isScrolled
          ? 'bg-purple-950/95 backdrop-blur-sm shadow-lg border-b border-yellow-400/20'
          : 'bg-purple-950/82 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="site-container">
        <div className="relative flex items-center justify-between gap-3 lg:gap-6 min-h-[48px]">
          {/* Mobile Left Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-xl bg-purple-900/90 text-yellow-400 hover:text-white border border-yellow-400/30 transition-colors"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Brand Mark: Centered & slightly smaller on mobile, Left-aligned on desktop */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#inicio');
            }}
            className="inline-flex items-center shrink-0 rounded-xl absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
            aria-label="Speed Açaí — Ir para o início"
          >
            <SpeedAcaiLogo
              size="custom"
              width={64}
              height={64}
              isDarkBg={true}
              showShadow={false}
              className="!w-11 !h-11 sm:!w-12 sm:!h-12 lg:!w-16 lg:!h-16"
            />
          </a>

          {/* Single-Line Navigation Links (Desktop & TV) */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="relative py-2 text-sm xl:text-base font-semibold text-white/90 hover:text-yellow-400 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-0.5 after:bg-yellow-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Franchise CTA + Fale Conosco */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={franchiseWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-purple-50 text-purple-900 text-sm xl:text-base font-black tracking-tight transition-all whitespace-nowrap shrink-0 btn-led-pulse ring-2 ring-yellow-300"
            >
              <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-95" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 led-dot-blink" />
              </span>
              <Handshake className="w-4 h-4 text-purple-900 shrink-0" />
              <span>Seja um Franqueado</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-md transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Fale Conosco</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-md transition-colors"
              aria-label="Fale Conosco"
              title="Fale Conosco"
            >
              <PhoneCall className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Top LED CTA Strip */}
      <div className="lg:hidden border-t border-yellow-400/25 bg-purple-950/95 py-2 px-4 flex justify-center">
        <a
          href={franchiseWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-1.5 rounded-full bg-white hover:bg-purple-50 text-purple-900 text-sm sm:text-base font-black tracking-tight transition-all btn-led-pulse ring-2 ring-yellow-300"
        >
          <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-95" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 led-dot-blink" />
          </span>
          <Handshake className="w-4 h-4 text-purple-900 shrink-0" />
          <span>Seja um Franqueado</span>
        </a>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          data-mobile-drawer
          data-lenis-prevent
          className="lg:hidden bg-purple-950 border-t border-purple-800/80 shadow-2xl max-h-[85vh] overflow-y-auto overscroll-contain"
        >
          <div className="site-container py-4 space-y-3">
            <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold text-white hover:text-yellow-400 hover:bg-purple-900/70 transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-yellow-400 text-sm" aria-hidden="true">→</span>
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-purple-800/80 space-y-2.5">
              <a
                href={franchiseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] py-3 px-4 rounded-xl bg-white hover:bg-purple-50 text-purple-900 font-black text-base text-center flex items-center justify-center gap-2.5 btn-led-pulse ring-2 ring-yellow-300 transition-colors"
              >
                <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-95" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 led-dot-blink" />
                </span>
                <Handshake className="w-5 h-5 text-purple-900" />
                <span>Seja um Franqueado</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-center flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <PhoneCall className="w-5 h-5" />
                <span>Fale Conosco</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
