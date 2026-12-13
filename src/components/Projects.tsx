import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ArrowUpRight, X, ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projectApp = PROJECTS_DATA[0];
  const projectPortfolio = PROJECTS_DATA[1];
  const projectLab = PROJECTS_DATA[2];

  return (
    <section id="projets" className="py-24 lg:py-36 border-b border-[#20201E] bg-[#F3EFE5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
            03. Projets &amp; Réalisations
          </div>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight text-balance">
            Outils conçus et démonstrations numériques
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#20201E]/75">
            Ouvrez une fiche pour consulter le détail complet des fonctionnalités et des technologies utilisées.
          </p>
        </div>

        {/* Modular Asymmetric Square & Rectangle Exhibition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tile 01: Wide Rectangle (7 cols) */}
          <article className="lg:col-span-7 border border-[#20201E] bg-[#EAE4D7] p-8 sm:p-10 flex flex-col justify-between min-h-[340px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#702D3A] font-semibold uppercase tracking-wider">
                  {projectApp.index} · {projectApp.categoryLabel}
                </span>
                <span className="text-[#20201E]/65">{projectApp.status}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#20201E] leading-snug">
                {projectApp.title}
              </h3>

              <p className="text-sm sm:text-base text-[#20201E]/85 leading-relaxed max-w-xl">
                {projectApp.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#20201E]/25 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#20201E]/75">
                {projectApp.technologies.join(' · ')}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(projectApp)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#20201E] hover:bg-[#702D3A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Consulter le dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Tile 02: Square Bordeaux Accent Block (5 cols) */}
          <article className="lg:col-span-5 border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-8 sm:p-10 flex flex-col justify-between min-h-[340px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#D66B3D] font-semibold uppercase tracking-wider">
                  {projectPortfolio.index} · {projectPortfolio.categoryLabel}
                </span>
                <span className="text-[#F3EFE5]/70">{projectPortfolio.status}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                {projectPortfolio.title}
              </h3>

              <p className="text-sm text-[#F3EFE5]/85 leading-relaxed">
                {projectPortfolio.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F3EFE5]/20 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(projectPortfolio)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] bg-[#F3EFE5] hover:bg-[#D66B3D] hover:text-[#F3EFE5] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Consulter le dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {projectPortfolio.linkUrl && (
                <a
                  href={projectPortfolio.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F3EFE5] hover:text-[#D66B3D] underline underline-offset-4"
                >
                  <span>{projectPortfolio.linkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </article>

          {/* Tile 03: Full-Width Analytical Exhibit Strip (12 cols) */}
          <article className="lg:col-span-12 border border-[#20201E] bg-[#F3EFE5] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#D66B3D] font-semibold">
                {projectLab.index} · {projectLab.categoryLabel} · {projectLab.status}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#20201E]">
                {projectLab.title}
              </h3>
              <p className="text-sm sm:text-base text-[#20201E]/80 leading-relaxed max-w-2xl">
                {projectLab.summary}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href={`#${projectLab.interactiveDemoId}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#D66B3D] hover:bg-[#702D3A] transition-colors whitespace-nowrap"
              >
                <span>Accéder au laboratoire</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedProject(projectLab)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Détails</span>
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Modal Dossier (Progressive Reveal) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20201E]/80 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl border-2 border-[#20201E] bg-[#F3EFE5] text-[#20201E] p-7 sm:p-10 my-8 shadow-[8px_8px_0px_#702D3A]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Fermer le dossier"
              className="absolute top-5 right-5 p-2 text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-10 pb-5 border-b border-[#20201E]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#702D3A] font-semibold">
                Dossier {selectedProject.index} · {selectedProject.categoryLabel}
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#20201E] leading-tight"
              >
                {selectedProject.title}
              </h3>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#702D3A] mb-1.5">
                  Objectif
                </div>
                <p className="text-[#20201E]/85 leading-relaxed">{selectedProject.objective}</p>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#702D3A] mb-2">
                  Réalisations détaillées
                </div>
                <ul className="space-y-2.5 text-[#20201E]/85">
                  {selectedProject.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono font-bold text-[#D66B3D] shrink-0">→</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#B8B1A5]">
                <div className="text-xs font-mono uppercase tracking-wider text-[#20201E]/65 mb-2">
                  Environnement &amp; Outils
                </div>
                <div className="text-xs font-mono font-semibold text-[#20201E]">
                  {selectedProject.technologies.join(' · ')}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#20201E] flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
              >
                Fermer
              </button>

              {selectedProject.interactiveDemoId && (
                <a
                  href={`#${selectedProject.interactiveDemoId}`}
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#D66B3D] hover:bg-[#702D3A] transition-colors inline-flex items-center gap-2"
                >
                  <span>Ouvrir le laboratoire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {selectedProject.linkUrl && (
                <a
                  href={selectedProject.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#702D3A] hover:bg-[#D66B3D] transition-colors inline-flex items-center gap-2"
                >
                  <span>{selectedProject.linkLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
