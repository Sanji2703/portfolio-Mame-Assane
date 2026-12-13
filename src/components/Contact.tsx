import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, MessageSquare, ExternalLink, Download, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/cvActions';

export const Contact: React.FC = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedType(null);
    }, 2500);
  };

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;
    setIsDownloading(true);
    await downloadCvPdf(PERSONAL_INFO.cvPdfUrl, PERSONAL_INFO.cvDownloadFilename);
    setIsDownloading(false);
  };

  return (
    <section id="contact" className="py-24 lg:py-36 border-b border-[#20201E] bg-[#F3EFE5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Spacious Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 pb-8 border-b border-[#20201E]">
          <div className="lg:col-span-7">
            <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
              06. Contact &amp; Stage
            </div>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight text-balance">
              Disponible pour un stage de data analyst
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#20201E]/80 leading-relaxed">
              Échangeons au sujet d'un stage ou d'une première expérience professionnelle à Dakar ou à distance.
            </p>
          </div>
        </div>

        {/* Modular Asymmetric Squares & Rectangles for Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Email Block (5 cols) */}
          <div className="md:col-span-5 border border-[#20201E] bg-[#EAE4D7] p-7 sm:p-8 flex flex-col justify-between min-h-[240px]">
            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#702D3A] mb-4">
                <span>01 · Courriel</span>
                <Mail className="w-4 h-4 text-[#D66B3D]" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#20201E]">
                Adresse E-mail
              </h3>
              <p className="mt-2 text-xs sm:text-sm font-mono text-[#20201E] break-all">
                {PERSONAL_INFO.email}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#20201E]/25 flex items-center gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Opportunité de stage - Mame Assane Ndoye')}`}
                className="flex-1 py-2.5 px-4 text-center text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#D66B3D] hover:bg-[#702D3A] transition-colors"
              >
                Écrire un e-mail
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                className="p-2.5 text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
                title="Copier l'adresse e-mail"
                aria-label="Copier l'adresse e-mail"
              >
                {copiedType === 'email' ? (
                  <Check className="w-4 h-4 text-[#702D3A]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Phone Block (4 cols) */}
          <div className="md:col-span-4 border border-[#20201E] bg-[#F3EFE5] p-7 sm:p-8 flex flex-col justify-between min-h-[240px]">
            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#702D3A] mb-4">
                <span>02 · Téléphone</span>
                <Phone className="w-4 h-4 text-[#D66B3D]" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#20201E]">
                Ligne Directe
              </h3>
              <p className="mt-2 text-xs sm:text-sm font-mono text-[#20201E]">
                {PERSONAL_INFO.phoneDisplay}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#B8B1A5] flex items-center gap-2">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex-1 py-2.5 px-4 text-center text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#20201E] hover:bg-[#702D3A] transition-colors"
              >
                Appeler
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.phoneDisplay, 'phone')}
                className="p-2.5 text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
                title="Copier le numéro de téléphone"
                aria-label="Copier le numéro de téléphone"
              >
                {copiedType === 'phone' ? (
                  <Check className="w-4 h-4 text-[#702D3A]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* WhatsApp Square Block (3 cols, Bordeaux) */}
          <div className="md:col-span-3 border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-7 sm:p-8 flex flex-col justify-between min-h-[240px]">
            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#D66B3D] mb-4">
                <span>03 · Direct</span>
                <MessageSquare className="w-4 h-4" />
              </div>
              <h3 className="font-editorial text-2xl font-bold">
                WhatsApp
              </h3>
              <p className="mt-2 text-xs font-mono text-[#F3EFE5]/80">
                {PERSONAL_INFO.phoneDisplay}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#F3EFE5]/20">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-3 text-center text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] bg-[#F3EFE5] hover:bg-[#D66B3D] hover:text-[#F3EFE5] transition-colors flex items-center justify-center gap-2"
              >
                <span>Écrire</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Metadata Strip with Distinct View & Download CV Actions */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="border border-[#20201E] bg-[#F3EFE5] p-5 flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#702D3A] shrink-0" />
            <div>
              <span className="font-mono uppercase font-semibold text-[#20201E] block">
                {PERSONAL_INFO.location}
              </span>
              <span className="text-[#20201E]/70">Dakar, Sénégal</span>
            </div>
          </div>

          <div className="border border-[#20201E] bg-[#F3EFE5] p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4 text-[#D66B3D] shrink-0" />
              <span className="font-mono uppercase font-semibold text-[#20201E]">
                CV Actualisé (PDF)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={PERSONAL_INFO.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono uppercase tracking-wider font-semibold text-[#20201E] border border-[#20201E] hover:bg-[#EAE4D7] transition-colors whitespace-nowrap"
              >
                <span>Voir mon CV</span>
                <ExternalLink className="w-3 h-3 text-[#702D3A]" />
              </a>
              <a
                href={PERSONAL_INFO.cvPdfUrl}
                download={PERSONAL_INFO.cvDownloadFilename}
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#702D3A] hover:bg-[#D66B3D] transition-colors whitespace-nowrap"
              >
                <Download className="w-3 h-3" />
                <span>{isDownloading ? 'Téléchargement...' : 'Télécharger mon CV'}</span>
              </a>
            </div>
          </div>

          <div className="border border-[#20201E] bg-[#F3EFE5] p-5 flex items-center gap-3">
            <Globe className="w-4 h-4 text-[#702D3A] shrink-0" />
            <div>
              <span className="font-mono uppercase font-semibold text-[#20201E] block">
                Portfolio en ligne
              </span>
              <a
                href={PERSONAL_INFO.publicAppUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[#702D3A] hover:text-[#D66B3D] underline underline-offset-4"
              >
                assaneportfolio.netlify.app
              </a>
            </div>
          </div>
        </div>

        {/* Copy Toast */}
        {copiedType && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-3 border-2 border-[#20201E] bg-[#702D3A] text-[#F3EFE5] text-xs font-mono shadow-[4px_4px_0px_#20201E] flex items-center gap-2">
            <Check className="w-4 h-4 text-[#D66B3D]" />
            <span>
              {copiedType === 'email' ? 'Adresse e-mail copiée' : 'Numéro de téléphone copié'}
            </span>
          </div>
        )}
      </div>
    </section>
  );
};
