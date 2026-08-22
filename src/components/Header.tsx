import React from 'react';
import { PhoneCall, ShieldCheck, MessageCircle } from 'lucide-react';
import { APGovtLogo } from './APGovtLogo';

interface HeaderProps {
  onOpenSupport?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSupport }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-800/10 shadow-xs">
      {/* Top Govt Bar */}
      <div className="bg-emerald-900 text-emerald-100 text-[11px] sm:text-xs px-3 sm:px-4 py-1 font-medium">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
            <span className="truncate">Govt of Andhra Pradesh • ఆంధ్రప్రదేశ్ ప్రభుత్వం</span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4 text-emerald-200 flex-shrink-0">
            <a
              href="tel:1902"
              className="flex items-center gap-1 hover:text-white transition-colors"
              title="Spandana Public Helpline"
            >
              <PhoneCall className="w-3 h-3 text-amber-400 flex-shrink-0" />
              <span className="hidden sm:inline">Spandana:</span>
              <strong className="text-white tracking-wider">1902</strong>
            </a>
            <span className="text-emerald-600">|</span>
            <button
              onClick={onOpenSupport}
              type="button"
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold transition-colors cursor-pointer"
              title="Open Live Citizen Help Desk"
            >
              <MessageCircle className="w-3 h-3 text-amber-400 flex-shrink-0" />
              <span>Live Help</span>
            </button>
            <span className="hidden md:inline text-emerald-600">|</span>
            <div className="hidden md:flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official Citizen Portal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Brand */}
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          {/* Official Andhra Pradesh State Emblem Logo */}
          <APGovtLogo size="md" variant="circular" className="shadow-md" />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1 truncate">
                <span>AP Schemes Portal</span>
              </h1>
              <span className="bg-amber-100 text-amber-900 text-[10px] sm:text-[11px] font-semibold px-1.5 sm:px-2 py-0.2 rounded-full border border-amber-300 whitespace-nowrap">
                సూపర్ సిక్స్ పథకాలు
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate">
              Andhra Pradesh Citizen Welfare &amp; DBT Portal
            </p>
          </div>
        </div>

        {/* Action / Status Badge + Live Help quick button on mobile/desktop */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={onOpenSupport}
            id="header-live-support-btn"
            className="flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-850 text-white px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold shadow-xs border border-emerald-500/50 cursor-pointer active:scale-95 transition-all"
            title="Open AP Seva Live Support Desk"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <MessageCircle className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-bold">Live Support</span>
          </button>

          <div
            id="portal-status-badge"
            className="hidden sm:flex items-center gap-1 sm:gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold shadow-2xs whitespace-nowrap"
            title="Official Government of AP Citizen Services Active"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>2026 Active</span>
          </div>
        </div>
      </div>
    </header>
  );
};
