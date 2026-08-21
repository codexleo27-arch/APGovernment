import React from 'react';
import { PhoneCall, ShieldCheck, Mail, MapPin, Landmark } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      {/* Top Support Banner */}
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand & Portal Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center text-amber-300">
              <Landmark className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">AP Schemes Portal</h4>
              <p className="text-[11px] text-emerald-400">ఆంధ్రప్రదేశ్ సంక్షేమ సేవలు</p>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Direct online citizen welfare and scheme registration gateway powered by the Government of Andhra Pradesh. Facilitating transparent DBT benefits to eligible families across 26 districts.
          </p>
          <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>256-bit SSL Encrypted &amp; Aadhaar DBT Integrated</span>
          </div>
        </div>

        {/* Helpline & Support */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white uppercase tracking-wider">
            Citizen Support &amp; Grievance
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a
                href="tel:1902"
                className="flex items-center gap-2 text-slate-300 hover:text-amber-400 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>
                  Spandana Toll-Free: <strong>1902</strong> (24x7 Helpline)
                </span>
              </a>
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>support@ap.gov.in / helpdesk.meeseva@ap.gov.in</span>
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>AP Secretariat, Velagapudi, Amaravati - 522503</span>
            </li>
          </ul>
        </div>

        {/* Quick Links & Information */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white uppercase tracking-wider">
            Official Portals
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            <li>
              <a href="https://gramawardsachivalayam.ap.gov.in" target="_blank" rel="noreferrer" className="hover:text-emerald-400 hover:underline">
                Grama / Ward Sachivalayam Portal
              </a>
            </li>
            <li>
              <a href="https://spandana.ap.gov.in" target="_blank" rel="noreferrer" className="hover:text-emerald-400 hover:underline">
                Spandana Citizen Grievance Redressal
              </a>
            </li>
            <li>
              <a href="https://onlineap.meeseva.gov.in" target="_blank" rel="noreferrer" className="hover:text-emerald-400 hover:underline">
                MeeSeva Citizen Services Gateway
              </a>
            </li>
            <li>
              <a href="https://ysraarogyasri.ap.gov.in" target="_blank" rel="noreferrer" className="hover:text-emerald-400 hover:underline">
                Dr. NTR Vaidya Seva Health Network
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950 py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} Government of Andhra Pradesh. All rights reserved.</p>
          <p className="text-slate-400">
            Official Citizen Welfare &amp; Direct Benefit Transfer Services Portal
          </p>
        </div>
      </div>
    </footer>
  );
};
