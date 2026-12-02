import React, { useEffect } from 'react';
import { X, LogIn, LogOut, Trash2, PhoneCall, BookmarkCheck, CheckCircle2 } from 'lucide-react';
import { useFirebase, QuoteRecord } from '../contexts/FirebaseContext';

export const QuotesDrawer: React.FC = () => {
  const {
    user,
    isAdmin,
    quotes,
    loadingQuotes,
    drawerOpen,
    setDrawerOpen,
    signInWithGoogle,
    signOutUser,
    updateQuoteStatus,
    deleteQuote,
  } = useFirebase();

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  const whatsappNumber = '5527997181310';

  const handleSendQuoteToWhatsApp = async (quote: QuoteRecord) => {
    const lines = [
      `Olá Speed Açaí! Segue minha solicitação salva:`,
      `*Resumo:* ${quote.title}`,
      quote.boxesQuantity ? `*Caixas de 10L:* ${quote.boxesQuantity}` : null,
      quote.containerType && quote.containerSizeMl
        ? `*Embalagem:* ${quote.containerType === 'copo' ? 'Copo' : 'Garrafinha'} ${quote.containerSizeMl}ml`
        : null,
      quote.notes ? `*Detalhes:* ${quote.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );

    if (quote.status === 'salva') {
      await updateQuoteStatus(quote.id, 'enviada_whatsapp');
    }
  };

  const getStatusLabel = (status: QuoteRecord['status']) => {
    switch (status) {
      case 'atendida':
        return { text: 'Atendida', cls: 'text-emerald-700' };
      case 'enviada_whatsapp':
        return { text: 'Enviada no WhatsApp', cls: 'text-purple-800' };
      default:
        return { text: 'Salva', cls: 'text-slate-600' };
    }
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quotes-drawer-title"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-4 bg-purple-950 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-yellow-400">
              {isAdmin ? 'Painel Administrativo' : 'Área do Cliente'}
            </p>
            <h2 id="quotes-drawer-title" className="text-lg font-extrabold">
              Cotações & Simulações Salvas
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-purple-900 hover:bg-purple-800 text-white flex items-center justify-center transition-colors"
            aria-label="Fechar painel de cotações"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 bg-[#FAF8FC]">
          {!user ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-900 flex items-center justify-center mx-auto">
                <BookmarkCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900">
                  Salve suas simulações e pedidos
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Entre com sua conta Google para salvar simulações de lucro no atacado, pedidos do catálogo e acompanhar suas solicitações.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-purple-950 hover:bg-purple-900 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-md transition-colors"
              >
                <LogIn className="w-4 h-4 text-yellow-400" />
                <span>Entrar com Google</span>
              </button>
            </div>
          ) : (
            <>
              {/* Account Bar */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {user.displayName || 'Cliente Speed Açaí'}
                  </div>
                  <div className="text-xs text-slate-500 truncate">{user.email}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sair</span>
                </button>
              </div>

              {/* Quotes List */}
              {loadingQuotes ? (
                <div className="py-10 text-center text-sm text-slate-500 font-medium">
                  Carregando cotações...
                </div>
              ) : quotes.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-800">
                    Nenhuma cotação salva ainda
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Use o Simulador de Lucro B2B (Caixas de 10L) para salvar suas simulações aqui.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {quotes.map((quote) => {
                    const statusInfo = getStatusLabel(quote.status);
                    return (
                      <div
                        key={quote.id}
                        className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-0.5 min-w-0">
                            <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                              <span className={statusInfo.cls}>{statusInfo.text}</span>
                              {isAdmin && quote.customerName && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="truncate">{quote.customerName}</span>
                                </>
                              )}
                            </div>
                            <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                              {quote.title}
                            </h3>
                          </div>

                          {(quote.status !== 'atendida' || isAdmin) && (
                            <button
                              type="button"
                              onClick={() => void deleteQuote(quote.id)}
                              className="min-w-[34px] min-h-[34px] rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors shrink-0"
                              aria-label="Excluir cotação"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        {quote.estimatedProfitBrl !== undefined && (
                          <div className="text-xs font-bold text-purple-900 tabular-nums">
                            Lucro estimado: R$ {quote.estimatedProfitBrl.toLocaleString('pt-BR')}
                          </div>
                        )}

                        {quote.notes && (
                          <p className="text-xs text-slate-600 leading-relaxed">{quote.notes}</p>
                        )}

                        <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSendQuoteToWhatsApp(quote)}
                            className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Enviar no WhatsApp</span>
                          </button>

                          {isAdmin && quote.status !== 'atendida' && (
                            <button
                              type="button"
                              onClick={() => void updateQuoteStatus(quote.id, 'atendida')}
                              className="min-h-[40px] px-3 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 text-white font-bold text-xs flex items-center justify-center gap-1 transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400" />
                              <span>Atendida</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
