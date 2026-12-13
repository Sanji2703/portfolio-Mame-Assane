import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, ExternalLink, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/cvActions';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const navLinks = [
    { label: 'Profil', href: '#profil' },
    { label: 'Compétences', href: '#competences' },
    { label: 'Projets', href: '#projets' },
    { label: 'Parcours', href: '#parcours' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;
    setIsDownloading(true);
    await downloadCvPdf(PERSONAL_INFO.cvPdfUrl, PERSONAL_INFO.cvDownloadFilename);
    setIsDownloading(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-[#20201E] bg-[#F3EFE5]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="font-editorial text-xl font-bold tracking-tight text-[#20201E] hover:text-[#702D3A] transition-colors whitespace-nowrap shrink-0"
        >
          M.A. NDOYE
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold uppercase tracking-wider text-[#20201E]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#D66B3D] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#D66B3D] decoration-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Distinct CV Actions (View in New Tab + Direct Download) */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <a
            href={PERSONAL_INFO.cvPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#20201E] border border-[#20201E] bg-[#F3EFE5] hover:bg-[#EAE4D7] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Voir mon CV</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#702D3A]" />
          </a>

          <a
            href={PERSONAL_INFO.cvPdfUrl}
            download={PERSONAL_INFO.cvDownloadFilename}
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F3EFE5] bg-[#20201E] hover:bg-[#702D3A] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#D66B3D]" />
            <span>{isDownloading ? 'Téléchargement...' : 'Télécharger mon CV'}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={PERSONAL_INFO.cvPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3EFE5] bg-[#20201E] whitespace-nowrap"
          >
            Voir CV
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="p-2 text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#20201E] bg-[#F3EFE5] px-6 py-6 space-y-1">
          {navLinks.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-3 text-sm font-semibold text-[#20201E] border-b border-[#B8B1A5]/60 hover:text-[#702D3A]"
            >
              <span>
                <span className="font-mono text-xs text-[#702D3A] mr-2">0{idx + 1}.</span>
                {link.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#D66B3D]" />
            </a>
          ))}
          <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={PERSONAL_INFO.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 text-center text-xs font-semibold uppercase tracking-wider text-[#20201E] border border-[#20201E] bg-[#F3EFE5] flex items-center justify-center gap-2"
            >
              <span>Voir mon CV</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#702D3A]" />
            </a>
            <a
              href={PERSONAL_INFO.cvPdfUrl}
              download={PERSONAL_INFO.cvDownloadFilename}
              onClick={(e) => {
                handleDownload(e);
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 px-4 text-center text-xs font-semibold uppercase tracking-wider text-[#F3EFE5] bg-[#702D3A] flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger mon CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
