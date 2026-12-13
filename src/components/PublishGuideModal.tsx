import React, { useState } from 'react';
import { X, Copy, Check, Globe, ExternalLink, MessageSquare, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface PublishGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PublishGuideModal: React.FC<PublishGuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const publicUrl = PERSONAL_INFO.publicAppUrl;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareText = `Découvrez le portfolio professionnel de Mame Assane Ndoye : ${publicUrl}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lien public du portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#20201E]/85 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border-2 border-[#20201E] bg-[#F3EFE5] text-[#20201E] p-6 sm:p-7 shadow-[8px_8px_0px_#702D3A] my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#20201E]">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#702D3A] uppercase tracking-wider font-semibold">
              <Globe className="w-3.5 h-3.5 text-[#D66B3D]" />
              <span>Publication en ligne</span>
            </div>
            <h3 className="mt-1 font-editorial text-2xl font-bold text-[#20201E]">
              Lien public du portfolio
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Fermer"
            className="p-2 text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Link Box */}
        <div className="mt-5 space-y-5">
          <div className="p-4 border border-[#20201E] bg-[#EAE4D7]">
            <div className="text-xs font-mono uppercase tracking-wider text-[#702D3A] font-semibold mb-2">
              Adresse officielle (Netlify) :
            </div>

            <div className="flex items-center gap-2 bg-[#F3EFE5] p-2 border border-[#20201E]">
              <input
                type="text"
                readOnly
                value={publicUrl}
                aria-label="URL publique du portfolio"
                className="flex-1 bg-transparent text-xs sm:text-sm font-mono text-[#20201E] px-2 py-1 outline-none select-all truncate font-semibold"
              />

              <button
                onClick={handleCopyLink}
                className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase font-semibold text-[#F3EFE5] bg-[#D66B3D] hover:bg-[#702D3A] transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copié' : 'Copier'}</span>
              </button>

              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors shrink-0"
                title="Ouvrir dans un nouvel onglet"
                aria-label="Ouvrir le portfolio en ligne"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Share */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noreferrer"
              className="py-2.5 px-3 text-center text-xs font-mono uppercase tracking-wider font-semibold text-[#F3EFE5] bg-[#702D3A] hover:bg-[#D66B3D] transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Partager WhatsApp</span>
            </a>

            <a
              href={`mailto:?subject=${encodeURIComponent('Portfolio de Mame Assane Ndoye')}&body=${encodeURIComponent(shareText)}`}
              className="py-2.5 px-3 text-center text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Envoyer par E-mail</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-[#20201E] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#20201E] border border-[#20201E] hover:bg-[#20201E] hover:text-[#F3EFE5] transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
