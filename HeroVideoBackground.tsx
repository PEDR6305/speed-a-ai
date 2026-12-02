import React, { useEffect, useRef } from 'react';
import { SpeedAcaiLogo } from './SpeedAcaiLogo';
import { MapPin, Award, Layers } from 'lucide-react';
import heroAcaiBowlImg from '../assets/images/acai_bowl_ninho_morango_1795038132344.jpg';
import { useFirebase } from '../contexts/FirebaseContext';

interface HeroVideoBackgroundProps {
  onExploreMenu: () => void;
  onWholesaleClick: () => void;
  onStoreClick: () => void;
}

interface MiniCupBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number;
  spin: number;
  alpha: number;
}

export const HeroVideoBackground: React.FC<HeroVideoBackgroundProps> = ({
  onStoreClick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { siteMedia } = useFirebase();

  const heroUnitPhoto = siteMedia.hero_unidade?.imageUrl || heroAcaiBowlImg;
  const heroUnitCaption = siteMedia.hero_unidade?.caption;

  const instagramUrl = 'https://www.instagram.com/speedacaioficial/?hl=en';
  const factoryMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Fabrica+Speed+Acai+Posto+da+Mata+Bahia';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const cupCount = 18;
    const cups: MiniCupBody[] = [];

    for (let i = 0; i < cupCount; i++) {
      const radius = 15 + Math.random() * 8;
      let x = radius + Math.random() * Math.max(40, canvas.width - radius * 2);
      let y = radius + Math.random() * Math.max(40, canvas.height - radius * 2);

      // Try non-overlapping spawn placement
      for (let attempt = 0; attempt < 15; attempt++) {
        const collides = cups.some((other) => {
          const dx = other.x - x;
          const dy = other.y - y;
          return Math.hypot(dx, dy) < other.radius + radius + 6;
        });
        if (!collides) break;
        x = radius + Math.random() * Math.max(40, canvas.width - radius * 2);
        y = radius + Math.random() * Math.max(40, canvas.height - radius * 2);
      }

      const speed = 0.55 + Math.random() * 0.55;
      const dir = Math.random() * Math.PI * 2;
      cups.push({
        x,
        y,
        vx: Math.cos(dir) * speed,
        vy: Math.sin(dir) * speed,
        radius,
        angle: (Math.random() - 0.5) * 0.6,
        spin: (Math.random() - 0.5) * 0.012,
        alpha: 0.48 + Math.random() * 0.24,
      });
    }

    const drawMiniCupOutline = (cup: MiniCupBody) => {
      const r = cup.radius;
      const topW = r * 0.72;
      const botW = r * 0.48;
      const cupTop = -r * 0.25;
      const cupBot = r * 0.76;

      ctx.save();
      ctx.translate(cup.x, cup.y);
      ctx.rotate(cup.angle);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Predominant site purple embroidery outline only (no fill)
      ctx.strokeStyle = `rgba(126, 34, 206, ${cup.alpha})`;
      ctx.lineWidth = 1.85;

      // Tapered cup body
      ctx.beginPath();
      ctx.moveTo(-topW, cupTop);
      ctx.lineTo(-botW, cupBot);
      ctx.quadraticCurveTo(0, cupBot + r * 0.14, botW, cupBot);
      ctx.lineTo(topW, cupTop);
      ctx.stroke();

      // Cup rim lip
      ctx.beginPath();
      ctx.moveTo(-topW * 1.12, cupTop);
      ctx.lineTo(topW * 1.12, cupTop);
      ctx.stroke();

      // Dome lid arc
      ctx.beginPath();
      ctx.arc(0, cupTop, topW * 0.96, Math.PI, 0, false);
      ctx.stroke();

      // Straw line from dome lid
      ctx.beginPath();
      ctx.moveTo(topW * 0.16, cupTop - topW * 0.88);
      ctx.lineTo(topW * 0.42, cupTop - r * 0.92);
      ctx.lineTo(topW * 0.66, cupTop - r * 0.98);
      ctx.stroke();

      // Subtle inner horizontal band (embroidery detail, no fill)
      ctx.strokeStyle = `rgba(147, 51, 234, ${cup.alpha * 0.68})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-topW * 0.8, cupTop + r * 0.34);
      ctx.lineTo(topW * 0.8, cupTop + r * 0.34);
      ctx.stroke();

      ctx.restore();
    };

    const stepPhysics = (width: number, height: number) => {
      // Move & wall bounce
      for (const c of cups) {
        c.x += c.vx;
        c.y += c.vy;
        c.angle += c.spin;

        if (c.x - c.radius < 0) {
          c.x = c.radius;
          c.vx = Math.abs(c.vx);
          c.spin = -c.spin;
        } else if (c.x + c.radius > width) {
          c.x = width - c.radius;
          c.vx = -Math.abs(c.vx);
          c.spin = -c.spin;
        }

        if (c.y - c.radius < 0) {
          c.y = c.radius;
          c.vy = Math.abs(c.vy);
          c.spin = -c.spin;
        } else if (c.y + c.radius > height) {
          c.y = height - c.radius;
          c.vy = -Math.abs(c.vy);
          c.spin = -c.spin;
        }
      }

      // Elastic pairwise mini-cup collisions
      for (let i = 0; i < cups.length; i++) {
        for (let j = i + 1; j < cups.length; j++) {
          const a = cups[i];
          const b = cups[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const minDist = a.radius + b.radius + 2;

          if (dist > 0 && dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;

            // Separate overlap equally
            const overlap = (minDist - dist) * 0.5;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;

            // Relative velocity along normal
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;

            if (velAlongNormal < 0) {
              const impulse = -velAlongNormal;
              a.vx -= impulse * nx;
              a.vy -= impulse * ny;
              b.vx += impulse * nx;
              b.vy += impulse * ny;

              // Subtle spin reaction on impact
              const tangentImpulse = (rvx * -ny + rvy * nx) * 0.015;
              a.spin = Math.max(-0.03, Math.min(0.03, a.spin - tangentImpulse));
              b.spin = Math.max(-0.03, Math.min(0.03, b.spin + tangentImpulse));
            }
          }
        }
      }
    };

    const renderFrame = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      for (const cup of cups) {
        drawMiniCupOutline(cup);
      }
    };

    const animate = () => {
      if (!prefersReducedMotion) {
        stepPhysics(canvas.width, canvas.height);
      }
      renderFrame();
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center bg-[radial-gradient(circle_at_50%_45%,#FFC933_0%,#FFBA00_55%,#E59F00_100%)] overflow-x-clip">
      {/* Measured Contrast Scrim for WCAG AA Legibility across all screens */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-purple-950/92 via-purple-950/80 to-purple-900/55 z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Colliding Unfilled Purple Mini-Cups Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero Content Layer */}
      <div className="relative z-20 site-container pt-36 sm:pt-40 lg:pt-36 3xl:pt-44 pb-32 sm:pb-40 lg:pb-44">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 3xl:gap-16 items-center">
          {/* Left Column: Brand Focal Point & Actions */}
          <div className="lg:col-span-7 xl:col-span-8 text-left space-y-5 sm:space-y-6">
            {/* Unboxed Clean Regional Kicker */}
            <div className="flex items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-yellow-300">
              <span className="h-0.5 w-6 bg-yellow-400 shrink-0" aria-hidden="true" />
              <span>Posto da Mata, Bahia · Desde 2019</span>
            </div>

            {/* Official Logo & Display Headline */}
            <div className="space-y-5 text-center lg:text-left">
              <div className="flex justify-center lg:justify-start">
                <SpeedAcaiLogo
                  size="xl"
                  isDarkBg={true}
                  className="shrink-0 !w-32 !h-32 sm:!w-44 sm:!h-44 lg:!w-56 lg:!h-56 3xl:!w-64 3xl:!h-64"
                />
              </div>
              <h1 className="text-[clamp(1.75rem,3.2vw,3.15rem)] font-black text-white tracking-tight leading-[1.15] max-w-2xl mx-auto lg:mx-0">
                Açaí cremoso de verdade para sua família e seu negócio.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-purple-100/95 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Produzido com polpa selecionada e textura inconfundível desde 2019. Visite nossas unidades ou abasteça seu estabelecimento direto da nossa fábrica com caixas de 10 litros.
              </p>
            </div>

            {/* Clean Typographic Highlights Strip */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/15 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <div className="text-white font-black text-lg sm:text-2xl tabular-nums">+50</div>
                <div className="text-purple-200 text-xs sm:text-sm font-medium">Sabores de Açaí e Sorvetes</div>
              </div>

              <div>
                <div className="text-white font-black text-lg sm:text-2xl tabular-nums">+60</div>
                <div className="text-purple-200 text-xs sm:text-sm font-medium">Complementos Frescos</div>
              </div>

              <div>
                <div className="text-yellow-400 font-black text-lg sm:text-2xl flex items-center justify-center lg:justify-start gap-1.5">
                  <Award className="w-5 h-5 shrink-0 hidden sm:inline" />
                  <span>10L</span>
                </div>
                <div className="text-purple-200 text-xs sm:text-sm font-medium">Fábrica & Atacado</div>
              </div>
            </div>
          </div>

          {/* Right Column: Spotlight Showcase Card (Mobile, Tablet, Desktop & TV) */}
          <div className="flex lg:col-span-5 xl:col-span-4 justify-center lg:justify-end">
            <div className="bg-purple-950 border border-yellow-400/25 rounded-3xl overflow-hidden text-white shadow-2xl w-full max-w-sm 3xl:max-w-md">
              <div className="aspect-[16/10] w-full overflow-hidden bg-purple-950 relative">
                <img
                  src={heroUnitPhoto}
                  alt={
                    heroUnitCaption ||
                    'Unidades Speed Açaí em Posto da Mata - Loja Self-Service e Fábrica'
                  }
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block w-full h-full object-cover"
                  style={{
                    objectPosition: `${siteMedia.hero_unidade?.posX ?? 50}% ${siteMedia.hero_unidade?.posY ?? 50}%`,
                  }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-950/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 bg-purple-950 p-6 space-y-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                    Unidades em Posto da Mata · BA
                  </div>
                  <h2 className="text-xl font-extrabold text-white mt-1">
                    Loja Self-Service & Fábrica
                  </h2>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-purple-800/70">
                    <span className="text-purple-300">Tradição:</span>
                    <span className="font-bold text-white tabular-nums">Desde 2019</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-purple-800/70">
                    <span className="text-purple-300">Atendimento:</span>
                    <span className="font-bold text-white">Varejo & Atacado</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-purple-300">Horário da Loja:</span>
                    <span className="font-bold text-yellow-400 tabular-nums">13:00h às 22:30h</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onStoreClick}
                    className="min-h-[44px] py-2.5 px-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-purple-950 font-black text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>Unidades</span>
                  </button>
                  <a
                    href={factoryMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] py-2.5 px-3 rounded-xl bg-purple-900 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm border border-purple-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Layers className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>Fábrica</span>
                  </a>
                </div>

                <div className="pt-1 text-center">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-purple-300 hover:text-yellow-400 transition-colors"
                  >
                    @speedacaioficial no Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Eased Atmospheric Fade into AboutSection */}
      <div
        className="absolute inset-x-0 -bottom-px h-40 sm:h-52 z-10 pointer-events-none section-fade-to-cream"
        aria-hidden="true"
      />
    </section>
  );
};
