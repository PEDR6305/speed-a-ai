import React, { useState } from 'react';
import { ChevronDown, Send } from 'lucide-react';

export const FAQContactSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [inquiryType, setInquiryType] = useState('geral');

  const faqs = [
    {
      question: 'Qual é o horário de funcionamento da loja self-service em Posto da Mata?',
      answer:
        'Nossa loja self-service funciona de Segunda a Domingo, das 13:00h às 22:30h, oferecendo ambiente aconchegante para toda a família e +60 complementos.',
    },
    {
      question: 'Como funciona o fornecimento no atacado para lanchonetes e revendedores?',
      answer:
        'Atendemos comércios, lanchonetes, sorveterias e supermercados com embalagens industriais de 10L, 20L e potes selados. Oferecemos preços de fábrica e entregas programadas na região de Posto da Mata e municípios vizinhos.',
    },
    {
      question: 'A Speed Açaí possui opções de açaí Zero Açúcar ou Fits?',
      answer:
        'Sim! Possuímos a linha Açaí Zero Açúcar (sem adição de açúcares refinados) e opções com alto teor de polpa natural para atender clientes com foco em alimentação saudável ou restrições alimentares.',
    },
    {
      question: 'Qual o pedido mínimo para compras no atacado?',
      answer:
        'O pedido mínimo para faturamento no atacado é de apenas 2 caixas ou baldes (20 litros no total). Entre em contato diretamente no nosso WhatsApp para conferir a tabela de preços atualizada.',
    },
    {
      question: 'A Speed Açaí possui serviço de delivery?',
      answer:
        'Não realizamos entregas por delivery. Atendemos você diretamente em nossa loja com balcão self-service para consumo no local ou retirada, e também com fornecimento no atacado e varejo em caixas e baldes.',
    },
  ];

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = '5527997181310';
    const text = `*Contato pelo Site Speed Açaí*\n\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Assunto:* ${
      inquiryType === 'atacado'
        ? 'Atacado e Fábrica'
        : inquiryType === 'franquia'
        ? 'Seja um Franqueado'
        : 'Dúvidas Gerais / Atendimento'
    }\n*Mensagem:* ${message}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contato" className="pt-14 sm:pt-20 3xl:pt-24 pb-32 sm:pb-40 3xl:pb-48 bg-[#FAF8FC] relative overflow-hidden">
      <div className="site-container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-purple-800">
            Atendimento · Tire Suas Dúvidas
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-purple-950 tracking-tight">
            Perguntas Frequentes & Contato
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Estamos prontos para atender você na nossa loja física ou para cotações de atacado.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
              Dúvidas Mais Comuns
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className="border border-slate-200 rounded-2xl overflow-hidden transition-colors bg-white"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full min-h-[54px] p-5 text-left font-extrabold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:text-purple-900 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-purple-900 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-200/70 pt-3.5 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct WhatsApp Message Form */}
          <div className="lg:col-span-5 bg-purple-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-purple-800/80 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                Atendimento Rápido
              </span>
              <h3 className="text-2xl font-black text-white">Fale Direto com a Gente</h3>
              <p className="text-purple-200 text-sm">
                Preencha os campos abaixo para iniciar uma conversa no WhatsApp oficial da Speed Açaí:
              </p>
            </div>

            <form onSubmit={handleSubmitContact} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                  Seu Nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Ex: João Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-purple-900/80 border border-purple-700 text-white placeholder-purple-400 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                  Seu WhatsApp / Telefone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  placeholder="(73) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-purple-900/80 border border-purple-700 text-white placeholder-purple-400 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <label htmlFor="contact-interest" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                  Qual o seu interesse?
                </label>
                <select
                  id="contact-interest"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-purple-900/80 border border-purple-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="geral">Dúvidas Gerais / Atendimento</option>
                  <option value="atacado">Atacado / Fábrica</option>
                  <option value="franquia">Seja um Franqueado</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  placeholder="Escreva sua dúvida ou pedido..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-purple-900/80 border border-purple-700 text-white placeholder-purple-400 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[50px] py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Fale Conosco</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Smooth Eased Atmospheric Fade into Footer */}
      <div
        className="absolute inset-x-0 -bottom-px h-36 sm:h-48 z-0 pointer-events-none section-fade-to-acai"
        aria-hidden="true"
      />
    </section>
  );
};
