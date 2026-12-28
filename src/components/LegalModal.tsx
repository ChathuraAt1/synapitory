import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isPrivacy = activeDoc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#08165A]/35 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[82vh] overflow-y-auto rounded-lg border border-[#E0E2E7] bg-white p-6 sm:p-8 shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-[#E0E2E7] pb-4">
          <div>
            <p className="text-xs text-[#5C6275] mb-1">Synapitory · Informational Notice</p>
            <h2 id="legal-modal-title" className="text-xl font-medium text-[#08165A]">
              {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E0E2E7] text-[#5C6275] transition-colors hover:border-[#08165A]/30 hover:text-[#08165A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-[#4A5064]">
          {isPrivacy ? (
            <>
              <p>
                This website serves as a public marketing overview for Synapitory, operated by
                Synapitory Solutions (Pvt) Ltd. (Sri Lanka) and Synapitory Solutions LLC. (United
                States).
              </p>
              <p>
                No account registration, persistent tracking cookies, or backend contact submission
                storage is active in this frontend demonstration site. Any details entered into the
                contact form remain strictly in your browser session and are cleared on refresh.
              </p>
              <p>
                Prior to connecting live inquiry processing or platform onboarding, final legal
                privacy disclosures covering data collection, retention, cross-border transfers, and
                user rights should be reviewed and published by counsel.
              </p>
            </>
          ) : (
            <>
              <p>
                All interface mockups, supplier network diagrams, charts, and forecasting previews
                presented on this site are illustrative conceptual demonstrations designed to
                communicate the capabilities of Synapitory.
              </p>
              <p>
                They do not represent live supplier telemetry, operational guarantees, or automated
                third-party data integrations. Testimonials shown in the preview section are
                clearly marked placeholder slots awaiting approved client submissions.
              </p>
              <p>
                For formal commercial inquiries regarding Synapitory Solutions (Pvt) Ltd. or
                Synapitory Solutions LLC., please reach out through our Colombo or Dallas offices.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E0E2E7] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#08165A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0e2278]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
