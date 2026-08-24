import React from 'react';
import { Train, ShieldCheck, Heart, ExternalLink, Zap, Layers, Box, Compass } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-md shadow-blue-600/30">
                <Train className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-xl text-slate-800 dark:text-white tracking-tight">
                RailBase<span className="text-blue-600">Pro</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              The premier open-access railway encyclopedia & rolling stock reference. Documenting electric & diesel locomotives, modern passenger coach technologies, heavy-haul freight wagons, and trainsets worldwide.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Database Live
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-slate-500 dark:text-slate-400">Broad & Standard Gauge Catalog</span>
            </div>
          </div>

          {/* Quick Links: Rolling Stock */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-600" />
              <span>Locomotives</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/engines?category=Electric Locomotive')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Electric Locomotives (WAP-7, WAG-9)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/engines?category=Diesel Locomotive')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Diesel Locomotives (GEVO, ALCO)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/engines?category=Steam Locomotive')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Steam Legends (Big Boy 4014)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/engines?category=High-Speed Power Car')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  High-Speed Bullet Power (N700S)
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links: Coaches & Wagons */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-500" />
              <span>Coaches & Wagons</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/coaches?family=LHB (Linke Hofmann Busch)')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  LHB Stainless Steel Coaches
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/coaches?family=Train 18 / Vande Bharat')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Vande Bharat Trainsets
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/wagons?category=Box Wagon')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  BOXNHL Coal Box Wagons
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/wagons?category=Tank Wagon')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  BTPN Petroleum Tankers
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/trains')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Know Your Train (Express, EMU, Vasuki)
                </button>
              </li>
            </ul>
          </div>

          {/* Interactive Tools & Admin */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-red-500" />
              <span>Tools & Portal</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/compare')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Side-by-Side Spec Comparator
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/learn')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Loco Class Decoder & Wheel Quiz
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin/login')} className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold hover:underline transition-colors">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Management Portal</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            &copy; 2026 Railway Encyclopedia. All rights reserved. Professional Series.
          </div>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all cursor-pointer font-bold">f</span>
            <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all cursor-pointer font-bold">t</span>
            <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all cursor-pointer font-bold">in</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
