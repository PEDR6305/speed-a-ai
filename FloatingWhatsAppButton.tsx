import React from 'react';
import { PhoneCall } from 'lucide-react';

export const FloatingWhatsAppButton: React.FC = () => {
  const whatsappNumber = '5527997181310';
  const whatsappMessage = encodeURIComponent(
    'Olá Speed Açaí! Vim pelo site e gostaria de falar com a equipe.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 min-w-[52px] min-h-[52px] p-3.5 sm:p-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center group"
      aria-label="Fale Conosco"
      title="Fale Conosco"
    >
      <PhoneCall className="w-6 h-6 text-white shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2.5 transition-all duration-200 text-sm font-extrabold">
        Fale Conosco
      </span>
    </a>
  );
};
