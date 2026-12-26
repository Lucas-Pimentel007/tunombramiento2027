import { useEffect } from 'react';
import { X, Check, Lock } from 'lucide-react';
import { CHECKOUT_URLS, buildCheckoutUrl } from '../utils/checkout';

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

export function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const upgradeHref = buildCheckoutUrl(CHECKOUT_URLS.planUpgrade24);
  const basicHref = buildCheckoutUrl(CHECKOUT_URLS.planBasico19);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091B2E]/75 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E8A33D]/40 text-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar oferta"
          className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center text-[#2B2B2B]/65 hover:text-[#0F2B46] hover:bg-[#FBF6EC] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C0392B]">
          OFERTA ÚNICA ANTES DE SALIR
        </p>

        <h3
          id="upgrade-modal-title"
          className="mt-2 text-2xl sm:text-[26px] font-extrabold leading-tight text-[#0F2B46]"
        >
          ¡Espera! No te vayas sin los bonos
        </h3>

        <p className="mt-3 text-[15px] leading-relaxed text-[#2B2B2B]">
          Por solo <strong className="text-[#0F2B46]">S/ 5 más</strong> llévate el
          Plan Completo con los 6 bonos de estudio (valor{' '}
          <span className="text-[#C0392B] font-semibold">S/ 154</span>).
        </p>

        <div className="mt-5 rounded-xl bg-[#FBF6EC] px-4 py-4 border border-[#E8A33D]/35">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#14707A]">
            Plan Completo + 6 bonos
          </p>
          <p className="mt-1 text-4xl sm:text-5xl font-extrabold text-[#0F2B46] tabular-nums">
            S/ 24
          </p>
          <div className="mt-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[#2B2B2B]/80">
            <Check className="w-4 h-4 text-[#18864B] shrink-0" aria-hidden="true" />
            <span>Pago único · Acceso inmediato y para siempre</span>
          </div>
        </div>

        <a
          href={upgradeHref}
          target="_blank"
          rel="noopener"
          data-checkout="true"
          className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#18864B] px-5 py-4 text-sm sm:text-base font-extrabold uppercase tracking-wide text-white shadow-[0_6px_18px_rgba(24,134,75,0.32)] hover:bg-[#136D3D] active:scale-[0.99] transition-all"
        >
          SÍ, QUIERO EL COMPLETO POR S/ 24
        </a>

        <p className="mt-2.5 inline-flex items-center justify-center gap-1.5 text-xs text-[#2B2B2B]/70">
          <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Pago 100% seguro · Garantía de 7 días</span>
        </p>

        <div className="mt-5 pt-4 border-t border-[#0F2B46]/10">
          <a
            href={basicHref}
            target="_blank"
            rel="noopener"
            data-checkout="true"
            className="text-sm text-[#2B2B2B]/65 underline underline-offset-4 hover:text-[#0F2B46] transition-colors"
          >
            No, quiero solo el Básico por S/ 19
          </a>
        </div>
      </div>
    </div>
  );
}
