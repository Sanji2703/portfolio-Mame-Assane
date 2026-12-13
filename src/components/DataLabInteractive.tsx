import React, { useState, useMemo } from 'react';
import { DEMO_DATASETS } from '../data/portfolioData';
import { DataSample } from '../types';
import { RefreshCw, Plus } from 'lucide-react';

export const DataLabInteractive: React.FC = () => {
  const [currentDatasetKey, setCurrentDatasetKey] = useState<string>('academic');
  const [customDataList, setCustomDataList] = useState<Record<string, DataSample[]>>({
    academic: DEMO_DATASETS.academic.data,
    club: DEMO_DATASETS.club.data,
  });

  const [activeItem, setActiveItem] = useState<DataSample | null>(null);
  const [newItemLabel, setNewItemLabel] = useState('');
  const [newItemValue, setNewItemValue] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const datasetConfig = DEMO_DATASETS[currentDatasetKey] || DEMO_DATASETS.academic;
  const data = customDataList[currentDatasetKey] || [];

  const stats = useMemo(() => {
    if (!data.length) {
      return { mean: 0, median: 0, stdDev: 0, variance: 0, min: 0, max: 0, q1: 0, q3: 0, cv: 0, count: 0 };
    }
    const values = data.map((d) => d.value).sort((a, b) => a - b);
    const n = values.length;
    const sum = values.reduce((acc, v) => acc + v, 0);
    const mean = sum / n;

    const median = n % 2 === 0
      ? (values[n / 2 - 1] + values[n / 2]) / 2
      : values[Math.floor(n / 2)];

    const variance = values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);

    const q1 = values[Math.floor(n * 0.25)];
    const q3 = values[Math.floor(n * 0.75)];
    const cv = mean > 0 ? (stdDev / mean) * 100 : 0;

    return {
      count: n,
      mean: Number(mean.toFixed(2)),
      median: Number(median.toFixed(2)),
      stdDev: Number(stdDev.toFixed(2)),
      variance: Number(variance.toFixed(2)),
      min: Number(values[0].toFixed(2)),
      max: Number(values[n - 1].toFixed(2)),
      q1: Number(q1.toFixed(2)),
      q3: Number(q3.toFixed(2)),
      cv: Number(cv.toFixed(1)),
    };
  }, [data]);

  const handleResetData = () => {
    setCustomDataList((prev) => ({
      ...prev,
      [currentDatasetKey]: DEMO_DATASETS[currentDatasetKey].data,
    }));
    setActiveItem(null);
    setShowAddForm(false);
  };

  const handleAddSample = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(newItemValue);
    if (isNaN(val) || !newItemLabel.trim()) return;

    const newSample: DataSample = {
      id: Date.now(),
      label: newItemLabel.trim(),
      value: val,
      secondaryValue: Math.round(val * 1.1),
      category: 'Observation ajoutée',
    };

    setCustomDataList((prev) => ({
      ...prev,
      [currentDatasetKey]: [...prev[currentDatasetKey], newSample],
    }));

    setNewItemLabel('');
    setNewItemValue('');
    setShowAddForm(false);
  };

  const chartMax = Math.max(...data.map((d) => d.value), stats.mean * 1.25) || 1;

  return (
    <section id="lab-stats" className="py-24 lg:py-36 border-b border-[#20201E] bg-[#EAE4D7]/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
              Démonstration Interactive · Statistique Descriptive
            </div>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight">
              Laboratoire d'Analyse Statistique
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#20201E]/75">
              Sélectionnez un échantillon ou ajoutez une observation pour observer en direct le comportement de la moyenne, de la médiane et de la dispersion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setCurrentDatasetKey('academic');
                setActiveItem(null);
              }}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#20201E] transition-colors cursor-pointer whitespace-nowrap ${
                currentDatasetKey === 'academic'
                  ? 'bg-[#20201E] text-[#F3EFE5]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              Notes académiques
            </button>
            <button
              type="button"
              onClick={() => {
                setCurrentDatasetKey('club');
                setActiveItem(null);
              }}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#20201E] transition-colors cursor-pointer whitespace-nowrap ${
                currentDatasetKey === 'club'
                  ? 'bg-[#702D3A] text-[#F3EFE5] border-[#702D3A]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              Assiduité
            </button>
          </div>
        </div>

        {/* Modular Split: 4 Editorial Indicator Squares (Left 4 Cols) + Chart Plate (Right 8 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 4 Columns: 2x2 Architectural Squares */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            <div className="aspect-square border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-5 flex flex-col justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#F3EFE5]/80">
                Moyenne (x̄)
              </span>
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold tabular-nums leading-none">
                  {stats.mean}
                </div>
                <div className="mt-1 text-xs font-mono text-[#D66B3D]">{datasetConfig.unit}</div>
              </div>
            </div>

            <div className="aspect-square border border-[#20201E] bg-[#F3EFE5] text-[#20201E] p-5 flex flex-col justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#702D3A]">
                Médiane (Me)
              </span>
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold tabular-nums leading-none">
                  {stats.median}
                </div>
                <div className="mt-1 text-xs font-mono text-[#20201E]/60">Seuil 50 %</div>
              </div>
            </div>

            <div className="aspect-square border border-[#20201E] bg-[#F3EFE5] text-[#20201E] p-5 flex flex-col justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#D66B3D] font-semibold">
                Écart-Type (σ)
              </span>
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold tabular-nums leading-none">
                  {stats.stdDev}
                </div>
                <div className="mt-1 text-xs font-mono text-[#20201E]/60">CV : {stats.cv}%</div>
              </div>
            </div>

            <div className="aspect-square border border-[#20201E] bg-[#20201E] text-[#F3EFE5] p-5 flex flex-col justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#B8B1A5]">
                IQR · Effectif
              </span>
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold tabular-nums leading-none">
                  {(stats.q3 - stats.q1).toFixed(1)}
                </div>
                <div className="mt-1 text-xs font-mono text-[#D66B3D]">N = {stats.count}</div>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Airy Histogram & Decision Synthesis */}
          <div className="lg:col-span-8 border border-[#20201E] bg-[#F3EFE5] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#B8B1A5]">
                <div>
                  <h3 className="font-editorial text-xl font-bold text-[#20201E]">
                    {datasetConfig.title}
                  </h3>
                  <p className="text-xs text-[#20201E]/65 mt-0.5">{datasetConfig.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase font-semibold text-[#F3EFE5] bg-[#D66B3D] hover:bg-[#702D3A] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ajouter</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetData}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
                    title="Réinitialiser l'échantillon"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Réinitialiser</span>
                  </button>
                </div>
              </div>

              {showAddForm && (
                <form
                  onSubmit={handleAddSample}
                  className="mt-4 p-4 border border-[#20201E] bg-[#EAE4D7] flex flex-wrap items-center gap-3 text-xs"
                >
                  <input
                    type="text"
                    placeholder="Libellé (ex: Obs. 17)"
                    value={newItemLabel}
                    onChange={(e) => setNewItemLabel(e.target.value)}
                    className="px-3 py-1.5 bg-[#F3EFE5] border border-[#20201E] text-[#20201E] placeholder-[#20201E]/45 font-mono focus:outline-none focus:border-[#D66B3D]"
                    required
                  />
                  <input
                    type="number"
                    step="0.1"
                    placeholder={`Valeur (${datasetConfig.unit})`}
                    value={newItemValue}
                    onChange={(e) => setNewItemValue(e.target.value)}
                    className="px-3 py-1.5 bg-[#F3EFE5] border border-[#20201E] text-[#20201E] placeholder-[#20201E]/45 font-mono w-32 focus:outline-none focus:border-[#D66B3D]"
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#20201E] text-[#F3EFE5] font-mono uppercase font-semibold cursor-pointer"
                  >
                    Calculer
                  </button>
                </form>
              )}

              {/* Histogram */}
              <div className="relative w-full overflow-x-auto mt-6 pb-2">
                <div className="min-w-[500px] h-48 flex items-end gap-2 px-1 pt-8 border-b border-[#20201E] relative">
                  {chartMax > 0 && (
                    <div
                      className="absolute left-0 right-0 border-b-2 border-dashed border-[#D66B3D] pointer-events-none z-10"
                      style={{ bottom: `${(stats.mean / chartMax) * 100}%` }}
                    >
                      <span className="absolute right-0 -top-6 text-[10px] font-mono font-semibold text-[#F3EFE5] bg-[#D66B3D] px-2 py-0.5">
                        x̄ = {stats.mean}
                      </span>
                    </div>
                  )}

                  {data.map((item) => {
                    const heightPercent = chartMax > 0 ? (item.value / chartMax) * 100 : 0;
                    const isAboveMean = item.value >= stats.mean;
                    const isSelected = activeItem?.id === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`text-[10px] font-mono mb-1 tabular-nums transition-opacity ${
                            isSelected
                              ? 'opacity-100 text-[#D66B3D] font-bold'
                              : 'opacity-0 group-hover:opacity-100 text-[#20201E]'
                          }`}
                        >
                          {item.value}
                        </div>

                        <div
                          className={`w-full max-w-[30px] border border-[#20201E] transition-colors ${
                            isSelected
                              ? 'bg-[#D66B3D]'
                              : isAboveMean
                              ? 'bg-[#702D3A] group-hover:bg-[#D66B3D]'
                              : 'bg-[#20201E] group-hover:bg-[#702D3A]'
                          }`}
                          style={{ height: `${Math.max(heightPercent, 5)}%` }}
                        />

                        <div className="mt-1.5 text-[9px] text-[#20201E]/70 truncate max-w-[40px] text-center font-mono">
                          {item.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Clean Footer Interpretation */}
            <div className="mt-5 pt-4 border-t border-[#B8B1A5] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#20201E]/85">
              <span>
                {activeItem
                  ? `Observation sélectionnée : ${activeItem.label} (${activeItem.value} ${datasetConfig.unit} — ${activeItem.category})`
                  : currentDatasetKey === 'academic'
                  ? `50 % des observations dépassent ${stats.median}${datasetConfig.unit} ; seuil Q1 à ${stats.q1}${datasetConfig.unit}.`
                  : `Assiduité médiane de ${stats.median} séances ; seuil Q1 à ${stats.q1} séances.`}
              </span>
              <span className="font-mono text-xs text-[#702D3A]">
                Min {stats.min} · Max {stats.max}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
