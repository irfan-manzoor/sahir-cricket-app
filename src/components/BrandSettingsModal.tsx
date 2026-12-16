import React, { useState } from 'react';
import { Palette, RotateCcw, Sun, Moon, X } from 'lucide-react';
import {
  BrandSettings,
  DEFAULT_BRAND_SETTINGS,
  ExportCardTheme,
} from '../services/brandSettings';
import { SahirEmblem, SahirLogo } from './SahirBrand';

interface BrandSettingsModalProps {
  settings: BrandSettings;
  onSave: (next: BrandSettings) => void;
  onClose: () => void;
}

export const BrandSettingsModal: React.FC<BrandSettingsModalProps> = ({
  settings,
  onSave,
  onClose,
}) => {
  const [organizationName, setOrganizationName] = useState(
    settings.organizationName
  );
  const [tournamentSubtitle, setTournamentSubtitle] = useState(
    settings.tournamentSubtitle
  );
  const [exportTheme, setExportTheme] = useState<ExportCardTheme>(
    settings.exportTheme
  );

  const handleResetDefault = () => {
    setOrganizationName(DEFAULT_BRAND_SETTINGS.organizationName);
    setTournamentSubtitle(DEFAULT_BRAND_SETTINGS.tournamentSubtitle);
    setExportTheme(DEFAULT_BRAND_SETTINGS.exportTheme);
  };

  const handleApply = () => {
    onSave({
      organizationName:
        organizationName.trim() || DEFAULT_BRAND_SETTINGS.organizationName,
      tournamentSubtitle: tournamentSubtitle.trim(),
      exportTheme,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="px-5 py-4 bg-[#184285] border-b border-[#0095D9]/50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Palette className="w-4 h-4 text-[#9BD2E9]" />
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Brand &amp; Export Settings
              </h2>
              <p className="text-[11px] text-[#9BD2E9]">
                Configure scorecard export theme and tournament header subtitle
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center text-white/80 hover:text-white rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] max-h-[82vh] overflow-y-auto modal-scroll flex flex-col gap-5 text-xs">
          {/* Live Export Header Preview */}
          <div className="rounded-xl overflow-hidden border border-[#E2E8F0]">
            <div className="px-4 py-3 bg-[#184285] border-b-2 border-[#0095D9] flex items-center justify-between gap-3">
              <SahirLogo
                organizationName={
                  organizationName.trim() || DEFAULT_BRAND_SETTINGS.organizationName
                }
                size="sm"
                pillSurface
              />
              <span className="text-[11px] font-medium text-[#9BD2E9] truncate">
                {tournamentSubtitle.trim() || 'Match Summary Export Preview'}
              </span>
            </div>
            <div
              className={`px-4 py-3 flex items-center justify-between ${
                exportTheme === 'dark'
                  ? 'bg-[#070E1A] text-white'
                  : 'bg-[#F8FAFC] text-[#1E293B]'
              }`}
            >
              <div className="flex items-center gap-2">
                <SahirEmblem className="w-4 h-4" />
                <span className="font-semibold">
                  {exportTheme === 'dark'
                    ? 'Dark Broadcast Scorecard Theme'
                    : 'Light Print Scorecard Theme'}
                </span>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-[#0095D9] font-bold">
                PNG &amp; PDF
              </span>
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-semibold text-[#334155]">
              Organization / Brand Name
            </span>
            <input
              type="text"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              placeholder="Sahir Associates"
              className="min-h-[42px] px-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#0095D9]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-semibold text-[#334155]">
              Tournament / Scorecard Subtitle
            </span>
            <input
              type="text"
              value={tournamentSubtitle}
              onChange={(e) => setTournamentSubtitle(e.target.value)}
              placeholder="e.g. Official Cricket Scoring & Match Operations"
              className="min-h-[42px] px-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#1E293B] focus:outline-none focus:border-[#0095D9]"
            />
          </label>

          <div>
            <span className="block font-semibold text-[#334155] mb-2">
              Match Summary Export Theme (PNG / PDF)
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setExportTheme('dark')}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border flex items-center justify-center gap-2 font-semibold transition-colors cursor-pointer ${
                  exportTheme === 'dark'
                    ? 'bg-[#184285] border-[#184285] text-white'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#475569] hover:border-[#0095D9]'
                }`}
              >
                <Moon className="w-4 h-4 text-[#0095D9]" />
                Dark Navy
              </button>
              <button
                type="button"
                onClick={() => setExportTheme('light')}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border flex items-center justify-center gap-2 font-semibold transition-colors cursor-pointer ${
                  exportTheme === 'light'
                    ? 'bg-[#184285] border-[#184285] text-white'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#475569] hover:border-[#0095D9]'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                Light Print
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={handleResetDefault}
              className="min-h-[40px] px-3 text-xs font-semibold text-[#184285] hover:text-[#0095D9] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sahir Associates Default
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-4 text-xs font-semibold text-[#475569] bg-[#F4F6F9] border border-[#CBD5E1] rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="min-h-[40px] px-5 text-xs font-bold text-white bg-[#184285] hover:bg-[#256BB2] rounded-xl cursor-pointer"
              >
                Save Brand Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
