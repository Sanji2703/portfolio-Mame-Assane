import React, { useState } from 'react';
import { ArrowUp, Share2, ExternalLink, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/cvActions';

interface FooterProps {
  onOpenShareModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenShareModal }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;
    setIsDownloading(true);
    await downloadCvPdf(PERSONAL_INFO.cvPdfUrl, PERSONAL_INFO.cvDownloadFilename);
    setIsDownloading(false);
  };

  return (
    <footer className="no-print bg-[#20201E] text-[#F3EFE5] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F3EFE5]/20 items-start">
          <div className="md:col-span-6 space-y-2.5">
            <div className="font-editorial text-2xl font-bold text-[#F3EFE5]">
              {PERSONAL_INFO.name}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#D66B3D]">
              {PERSONAL_INFO.headlineTag}
            </div>
            <p className="text-xs sm:text-sm text-[#F3EFE5]/75 max-w-md leading-relaxed pt-1">
              {PERSONAL_INFO.cvHeadline}. {PERSONAL_INFO.cityCountry}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs font-mono uppercase tracking-wider">
            <div className="text-[#B8B1A5] mb-3">Sections</div>
            <div className="flex flex-col space-y-2">
              <a href="#profil" className="hover:text-[#D66B3D] transition-colors">01. Profil &amp; Double Cursus</a>
              <a href="#competences" className="hover:text-[#D66B3D] transition-colors">02. Compétences</a>
              <a href="#projets" className="hover:text-[#D66B3D] transition-colors">03. Projets</a>
              <a href="#lab-stats" className="hover:text-[#D66B3D] transition-colors">Labo Statistique</a>
              <a href="#parcours" className="hover:text-[#D66B3D] transition-colors">04. Formation &amp; Expériences</a>
              <a href="#engagements" className="hover:text-[#D66B3D] transition-colors">05. Engagements</a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs font-mono uppercase tracking-wider">
            <div className="text-[#B8B1A5]">Accès direct</div>
            <div className="flex flex-col gap-2.5">
              <a
                href={PERSONAL_INFO.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-left text-[#F3EFE5] hover:text-[#D66B3D] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#D66B3D]" />
                <span>Voir mon CV</span>
              </a>
              <a
                href={PERSONAL_INFO.cvPdfUrl}
                download={PERSONAL_INFO.cvDownloadFilename}
                onClick={handleDownload}
                className="inline-flex items-center gap-2 text-left text-[#F3EFE5] hover:text-[#D66B3D] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#D66B3D]" />
                <span>{isDownloading ? 'Téléchargement...' : 'Télécharger mon CV'}</span>
              </a>
              <button
                type="button"
                onClick={onOpenShareModal}
                className="inline-flex items-center gap-2 text-left text-[#F3EFE5] hover:text-[#D66B3D] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#D66B3D]" />
                <span>Partager le lien public</span>
              </button>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-[#F3EFE5]/80 hover:text-[#D66B3D] transition-colors lowercase"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#B8B1A5]">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name} — {PERSONAL_INFO.location}.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-2 border border-[#F3EFE5]/30 text-[#F3EFE5] hover:bg-[#702D3A] hover:border-[#702D3A] transition-colors cursor-pointer uppercase tracking-wider"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
