import React, { useState } from 'react';
import { PERSONAL_INFO, EDUCATION_DATA } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const [activeAxisIndex, setActiveAxisIndex] = useState<string>('01');
  const activeAxis =
    PERSONAL_INFO.focusAxes.find((a) => a.index === activeAxisIndex) || PERSONAL_INFO.focusAxes[0];

  const simac = EDUCATION_DATA[0];
  const sid = EDUCATION_DATA[1];

  return (
    <section id="profil" className="py-24 lg:py-36 border-b border-[#20201E] bg-[#F3EFE5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Row: Section Title + Profile Prose + Double Degree Modular Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: Profile Note */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
                01. Profil &amp; Double Cursus
              </div>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight text-balance">
                À la croisée des données et de la cybersécurité
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#20201E]/85 leading-relaxed first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:text-[#702D3A] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              {PERSONAL_INFO.profileParagraph}
            </p>

            {/* Minimal Coordinates Line */}
            <div className="pt-4 border-t border-[#B8B1A5] flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono text-[#20201E]/75">
              <span>{PERSONAL_INFO.location}</span>
              <span>Français (Bilingue) · Anglais (B2)</span>
            </div>
          </div>

          {/* Right 7 Columns: Asymmetric Square & Rectangle Double-Degree Architecture */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-6 gap-4">
            {/* Block 1 (3 cols, tall square-ish): UN-CHK SIMAC */}
            <div className="sm:col-span-3 border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-7 sm:p-8 flex flex-col justify-between min-h-[260px]">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#F3EFE5]/80">
                <span>Cursus 01</span>
                <span>{simac.period}</span>
              </div>

              <div className="my-6">
                <div className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                  {simac.shortDegree}
                </div>
                <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#D66B3D]">
                  {simac.shortInstitution} · {simac.location}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#F3EFE5]/85 leading-relaxed">
                Sciences Informatiques et Mathématiques de la Cybersécurité.
              </p>
            </div>

            {/* Block 2 (3 cols, tall square-ish): EMIA SID */}
            <div className="sm:col-span-3 border border-[#20201E] bg-[#EAE4D7] text-[#20201E] p-7 sm:p-8 flex flex-col justify-between min-h-[260px]">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#702D3A]">
                <span>Cursus 02</span>
                <span>{sid.period}</span>
              </div>

              <div className="my-6">
                <div className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                  {sid.shortDegree}
                </div>
                <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#702D3A]">
                  {sid.shortInstitution} · {sid.location}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#20201E]/85 leading-relaxed">
                Statistique et Informatique Décisionnelle.
              </p>
            </div>

            {/* Block 3 (4 cols, horizontal rectangle): Double Cursus Bridge */}
            <div className="sm:col-span-4 border border-[#20201E] bg-[#F3EFE5] p-6 flex flex-col justify-between">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#702D3A]">
                Complémentarité académique
              </div>
              <p className="mt-2 text-sm text-[#20201E]/85 leading-relaxed">
                Une approche quantitative (statistiques, bases de données, Python, R) renforcée par la rigueur mathématique et la maîtrise des systèmes informatiques.
              </p>
            </div>

            {/* Block 4 (2 cols, orange accent square): Stage CTA */}
            <a
              href="#contact"
              className="sm:col-span-2 border border-[#20201E] bg-[#D66B3D] text-[#F3EFE5] p-6 flex flex-col justify-between hover:bg-[#20201E] transition-colors"
            >
              <ArrowUpRight className="w-5 h-5 self-end" />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#F3EFE5]/85">
                  Candidature
                </div>
                <div className="mt-1 font-editorial text-xl font-bold leading-tight">
                  Stage Data Analyst
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Tier: Interactive 4-Square Focus Selector (Progressive Disclosure) */}
        <div className="mt-20 lg:mt-24 pt-12 border-t border-[#20201E]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A]">
                Domaines d'intérêt
              </div>
              <h3 className="mt-1 font-editorial text-2xl font-bold text-[#20201E]">
                Explorer les quatre axes du profil
              </h3>
            </div>
            <span className="text-xs font-mono text-[#20201E]/60">
              Sélectionnez un carré pour afficher le détail
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 4 Interactive Modular Squares */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {PERSONAL_INFO.focusAxes.map((axis) => {
                const isActive = axis.index === activeAxisIndex;
                return (
                  <button
                    key={axis.index}
                    type="button"
                    onClick={() => setActiveAxisIndex(axis.index)}
                    className={`aspect-square p-4 sm:p-5 border border-[#20201E] text-left flex flex-col justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#20201E] text-[#F3EFE5]'
                        : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? 'text-[#D66B3D]' : 'text-[#702D3A]'
                      }`}
                    >
                      {axis.index}
                    </span>
                    <span className="font-editorial text-sm sm:text-base font-bold leading-snug">
                      {axis.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Single Focused Reading Rectangle */}
            <div className="lg:col-span-5 border border-[#20201E] bg-[#EAE4D7] p-7 sm:p-8 flex flex-col justify-between">
              <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A]">
                Axe {activeAxis.index} — Détail
              </div>
              <div className="my-4">
                <h4 className="font-editorial text-2xl font-bold text-[#20201E]">
                  {activeAxis.title}
                </h4>
                <p className="mt-3 text-sm sm:text-base text-[#20201E]/85 leading-relaxed">
                  {activeAxis.detail}
                </p>
              </div>
              <div className="text-[11px] font-mono text-[#20201E]/60">
                Positionnement issu du double cursus SIMAC &amp; SID
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
