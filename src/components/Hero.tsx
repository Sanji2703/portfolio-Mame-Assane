import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/cvActions';

interface HeroProps {
  onOpenShareModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShareModal }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isDownloading, setIsDownloading] = useState(false);

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;
    setIsDownloading(true);
    await downloadCvPdf(PERSONAL_INFO.cvPdfUrl, PERSONAL_INFO.cvDownloadFilename);
    setIsDownloading(false);
  };

  return (
    <section className="relative border-b border-[#20201E] bg-[#F3EFE5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-14 pb-20 lg:pt-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left 6 Columns: Airy Editorial Masthead */}
          <motion.div {...fadeProps} className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#702D3A]">
                <span>{PERSONAL_INFO.location}</span>
                <span aria-hidden="true" className="text-[#B8B1A5]">·</span>
                <button
                  type="button"
                  onClick={onOpenShareModal}
                  className="underline underline-offset-4 decoration-[#D66B3D] hover:text-[#D66B3D] transition-colors cursor-pointer"
                >
                  assaneportfolio.netlify.app
                </button>
              </div>

              <h1 className="font-editorial text-5xl sm:text-6xl xl:text-[4.5rem] font-bold text-[#20201E] leading-[1.02] tracking-tight text-balance">
                Mame Assane{' '}
                <span className="italic font-semibold text-[#702D3A]">Ndoye</span>
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-[#20201E] leading-relaxed max-w-xl">
              Étudiant en <strong className="font-semibold">double licence</strong> — Cybersécurité (<span className="underline decoration-[#702D3A] decoration-2 underline-offset-4">SIMAC</span>) et Statistique &amp; Informatique Décisionnelle (<span className="underline decoration-[#D66B3D] decoration-2 underline-offset-4">SID</span>).
            </p>

            <p className="text-sm sm:text-base text-[#20201E]/75 leading-relaxed max-w-lg">
              {PERSONAL_INFO.cvHeadline}.
            </p>

            {/* Primary Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#profil"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#D66B3D] hover:bg-[#702D3A] transition-colors whitespace-nowrap"
              >
                <span>Découvrir le profil</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#702D3A] hover:bg-[#20201E] transition-colors whitespace-nowrap"
              >
                <span>Voir mon CV</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={PERSONAL_INFO.cvPdfUrl}
                download={PERSONAL_INFO.cvDownloadFilename}
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] border border-[#20201E] bg-[#F3EFE5] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>{isDownloading ? 'Téléchargement...' : 'Télécharger mon CV'}</span>
              </a>
            </div>
          </motion.div>

          {/* Right 6 Columns: Geometric Modular Composition of Squares & Rectangles */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.55, delay: 0.1 },
                })}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto lg:ml-auto lg:mr-0">
              {/* Large Square: Portrait (3x3) */}
              <div className="col-span-3 row-span-3 aspect-square border border-[#20201E] bg-[#EAE4D7] p-2.5">
                <div className="h-full w-full overflow-hidden border border-[#20201E] bg-[#B8B1A5]/25">
                  <img
                    src={PERSONAL_INFO.portraitImage}
                    alt="Portrait de Mame Assane Ndoye"
                    className="h-full w-full object-cover object-[center_18%] grayscale-[10%] contrast-[1.03]"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.includes('WhatsApp_Image')) {
                        target.src = '/assets/aistudio/WhatsApp_Image_2026-10-27_at_03.58.02_07ca6d29.jpeg';
                      }
                    }}
                  />
                </div>
              </div>

              {/* Vertical Bordeaux Rectangle (1x2): UN-CHK SIMAC */}
              <a
                href="#parcours"
                className="col-span-1 row-span-2 border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-3 flex flex-col justify-between hover:bg-[#5B232E] transition-colors"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F3EFE5]/75">
                  UN-CHK
                </span>
                <div>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold leading-none">L2</div>
                  <div className="mt-1 text-[11px] font-mono uppercase tracking-wider">SIMAC</div>
                </div>
              </a>

              {/* Burnt Orange Square (1x1): EMIA SID */}
              <a
                href="#parcours"
                className="col-span-1 row-span-1 aspect-square border border-[#20201E] bg-[#D66B3D] text-[#F3EFE5] p-3 flex flex-col justify-between hover:bg-[#20201E] transition-colors"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F3EFE5]/85">
                  EMIA
                </span>
                <div>
                  <div className="font-editorial text-xl sm:text-2xl font-bold leading-none">L2</div>
                  <div className="text-[10px] font-mono uppercase">SID</div>
                </div>
              </a>

              {/* Horizontal Sand Rectangle (2x1): Domains */}
              <div className="col-span-2 row-span-1 border border-[#20201E] bg-[#EAE4D7] px-4 py-3 flex flex-col justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#702D3A]">
                  Positionnement
                </span>
                <div className="font-editorial text-sm sm:text-base font-bold text-[#20201E]">
                  Données · Systèmes · Cyber
                </div>
              </div>

              {/* Cream Spacer Square (1x1): Stage */}
              <a
                href="#contact"
                className="col-span-1 row-span-1 aspect-square border border-[#20201E] bg-[#F3EFE5] p-3 flex flex-col justify-between hover:bg-[#EAE4D7] transition-colors"
              >
                <span className="text-[10px] font-mono uppercase text-[#20201E]/60">Objectif</span>
                <span className="text-xs font-mono font-semibold text-[#702D3A] leading-tight">
                  Stage Data
                </span>
              </a>

              {/* Ink Dark Square (1x1): Projets */}
              <a
                href="#projets"
                className="col-span-1 row-span-1 aspect-square border border-[#20201E] bg-[#20201E] text-[#F3EFE5] p-3 flex flex-col justify-between hover:bg-[#702D3A] transition-colors"
              >
                <ArrowUpRight className="w-4 h-4 text-[#D66B3D] self-end" />
                <span className="text-xs font-mono uppercase tracking-wider">Projets</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
