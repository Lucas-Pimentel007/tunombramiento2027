import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalTab = 'terminos' | 'privacidad' | 'contacto' | null;

interface LegalModalProps {
  tab: LegalTab;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  Exclude<LegalTab, null>,
  { title: string; paragraphs: string[] }
> = {
  terminos: {
    title: 'Términos de uso',
    paragraphs: [
      'Este producto corresponde a material de estudio digital en formato PDF elaborado de forma independiente para docentes que se preparan para el concurso de Nombramiento Docente.',
      'El acceso es personal e intransferible, mediante pago único gestionado de forma segura a través de la plataforma Hotmart.',
      'Cuenta con una garantía incondicional de 7 días calendario desde la compra. Dentro de ese plazo puedes solicitar el reembolso del 100% directamente en la plataforma de pago.',
    ],
  },
  privacidad: {
    title: 'Política de privacidad',
    paragraphs: [
      'Respetamos tu privacidad. Este sitio no almacena datos de tarjetas ni información bancaria; todas las transacciones se procesan bajo el entorno cifrado de Hotmart.',
      'El correo electrónico que ingreses durante la compra se utiliza únicamente para enviarte el enlace de descarga de tu material y comunicaciones relacionadas con tu pedido.',
    ],
  },
  contacto: {
    title: 'Contacto y soporte',
    paragraphs: [
      'Si tienes alguna duda antes o después de tu compra, o necesitas ayuda para acceder a tus archivos en PDF, revisa el correo de confirmación enviado por Hotmart donde encontrarás los datos de soporte directo.',
      'Para solicitudes de reembolso dentro de los 7 días, puedes gestionarlo rápidamente desde el área de compras de Hotmart.',
    ],
  },
};

export function LegalModal({ tab, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!tab) return;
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
  }, [tab, onClose]);

  if (!tab) return null;

  const content = LEGAL_CONTENT[tab];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091B2E]/75 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-7 shadow-2xl text-left"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center text-[#2B2B2B]/65 hover:text-[#0F2B46] hover:bg-[#FBF6EC] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3
          id="legal-modal-title"
          className="text-xl font-extrabold text-[#0F2B46] pr-8"
        >
          {content.title}
        </h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#2B2B2B]">
          {content.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
