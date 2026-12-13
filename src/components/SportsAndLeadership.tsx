import React from 'react';
import { PERSONAL_DISTINCTIONS } from '../data/portfolioData';
import { Award } from 'lucide-react';

export const SportsAndLeadership: React.FC = () => {
  return (
    <section
      id="engagements"
      className="py-20 lg:py-28 border-b border-[#20201E] bg-[#EAE4D7]/55"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
            05. Engagements &amp; Distinctions Personnelles
          </div>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight text-balance">
            Discipline sportive &amp; transmission
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#20201E]/80 leading-relaxed">
            {PERSONAL_DISTINCTIONS.intro}
          </p>
        </div>

        {/* Proportional 3-Block Geometric Composition (Not overpowering the tech profile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Square/Block 1: Personal Continental Distinction (4 cols, Bordeaux Accent) */}
          <div className="lg:col-span-4 border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-7 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#D66B3D]">
              <span>Distinction Sportive</span>
              <Award className="w-4 h-4" />
            </div>

            <div className="my-6">
              <h3 className="font-editorial text-2xl font-bold leading-snug">
                {PERSONAL_DISTINCTIONS.vovinamDistinction.title}
              </h3>
              <div className="mt-2 text-xs font-mono text-[#F3EFE5]/80">
                {PERSONAL_DISTINCTIONS.vovinamDistinction.competition}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#F3EFE5]/85 leading-relaxed">
              {PERSONAL_DISTINCTIONS.vovinamDistinction.summary}
            </p>
          </div>

          {/* Rectangle 2: Community & Pedagogical Commitments (5 cols, Cream Surface) */}
          <div className="lg:col-span-5 border border-[#20201E] bg-[#F3EFE5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            {PERSONAL_DISTINCTIONS.communityItems.map((item, idx) => (
              <div
                key={item.index}
                className={idx > 0 ? 'pt-6 border-t border-[#B8B1A5]' : ''}
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#702D3A] mb-1.5">
                  <span className="font-semibold">{item.index}</span>
                  <span>{item.period}</span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#20201E]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#20201E]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Square 3: Clean Metric Anchor (3 cols, Burnt Orange Square) */}
          <div className="lg:col-span-3 border border-[#20201E] bg-[#D66B3D] text-[#F3EFE5] p-7 sm:p-8 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase tracking-wider text-[#F3EFE5]/85">
              Vovinam Viet Vo Dao
            </div>

            <div className="my-6">
              <div className="font-editorial text-5xl font-bold leading-none">8 ans</div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#F3EFE5]/90">
                Pratique &amp; encadrement
              </div>
            </div>

            <p className="text-xs text-[#F3EFE5]/90 leading-relaxed">
              Rigueur, sens du collectif et régularité dans l'effort.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
