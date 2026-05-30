/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, translations } from '../translations';

const laundryHeroImg = "/src/assets/images/laundry_hero_1779733001164.png";

interface HeroProps {
  onOpenOrderModal: () => void;
  onExploreServices: () => void;
  onOpenTracker: () => void;
  language: Language;
}

export default function Hero({ onOpenOrderModal, onExploreServices, onOpenTracker, language }: HeroProps) {
  const text = translations[language].hero;

  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-slate-950"
    >
      {/* Background Graphic Content */}
      <div className="absolute inset-0 z-0 opacity-45">
        <img
          src={laundryHeroImg}
          alt="Modern tech-integrated WashEase clean laundry setup and tracking dashboard environment"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/60" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 md:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Copy (7 cols in wide and centered in narrow) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-8">
            {/* SaaS Platform badge */}
            <div className="inline-flex items-center self-start gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span>{text.tagline}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black text-white tracking-tight leading-tight">
              {language === 'id' ? (
                <>
                  Solusi Laundry <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
                    Cepat, Mudah, dan Cerdas
                  </span>
                </>
              ) : (
                <>
                  Fast, Easy, and <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
                    Smart Laundry
                  </span> Solution
                </>
              )}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg font-medium max-w-2xl leading-relaxed">
              {text.subheadline}
            </p>

            {/* CTA list */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                id="hero-cta-order-now"
                type="button"
                onClick={onOpenOrderModal}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-black text-white bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-500 hover:to-blue-700 rounded-2xl shadow-xl shadow-cyan-950/50 hover:shadow-cyan-900/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
              >
                <span>{text.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              
              <button
                id="hero-cta-tracker-launch"
                type="button"
                onClick={onOpenTracker}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-black text-slate-300 bg-slate-900/80 hover:bg-slate-850 hover:text-white border border-slate-800 rounded-2xl transition-all duration-200 cursor-pointer"
              >
                <span>{text.ctaSecondary}</span>
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </button>
            </div>

            {/* Quick trust banner */}
            <div className="pt-6 border-t border-slate-800 grid grid-cols-3 gap-4">
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">24 Jam</div>
                <div className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">{language === 'id' ? 'Waktu Selesai' : 'Turnaround Time'}</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">99.8%</div>
                <div className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">{language === 'id' ? 'Tingkat Serat Aman' : 'Fabric Care Score'}</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">SSL 100%</div>
                <div className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">{language === 'id' ? 'Sistem Pembayaran' : 'Digital Pay Shield'}</div>
              </div>
            </div>
          </div>

          {/* Interactive Hero Widget Area (5 cols) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Visual Glass card for current statistics/live ordering preview */}
            <div className="relative bg-slate-900/65 backdrop-blur-xl border border-slate-800/85 p-6 rounded-3xl shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />

              <div className="flex items-center justify-between mb-4 border-b border-slate-800/60 pb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                <span className="text-[10px] font-mono font-black text-slate-500 bg-slate-800/80 px-2 py-0.5 rounded-sm uppercase tracking-wide">
                  {text.previewTitle}
                </span>
              </div>

              {/* Step checklist tracking preview layout */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">1</div>
                  <div>
                    <h4 className="text-xs sm:text-xs font-black text-white uppercase tracking-wide">{text.step1Title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{text.step1Desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">2</div>
                  <div>
                    <h4 className="text-xs sm:text-xs font-black text-white uppercase tracking-wide">{text.step2Title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{text.step2Desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">3</div>
                  <div>
                    <h4 className="text-xs sm:text-xs font-black text-white uppercase tracking-wide">{text.step3Title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{text.step3Desc}</p>
                  </div>
                </div>

                {/* mini Order card action */}
                <div className="mt-6 bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex flex-col space-y-3">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-400 font-mono tracking-wider">{text.estRate}</span>
                    <span className="text-white font-black text-xs">{language === 'id' ? 'Mulai Rp 15.000 / kg' : '$1.20 / lb'}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] border-t border-slate-900 pt-2">
                    <span className="text-slate-400 font-mono tracking-wider">{text.dispatch}</span>
                    <span className="text-cyan-400 font-bold text-right">{text.closest}</span>
                  </div>
                  
                  <button
                    id="hero-card-instant-schedule-pickup"
                    type="button"
                    onClick={onOpenOrderModal}
                    className="w-full py-2.5 text-center bg-cyan-500 hover:bg-cyan-600 transition-colors cursor-pointer text-slate-950 font-black text-xs rounded-xl tracking-wider uppercase shadow-md shadow-cyan-500/10"
                  >
                    {text.launchBtn}
                  </button>
                </div>
              </div>

              {/* bottom mini log bar */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1.5 text-emerald-500 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping" />
                  {text.gatewayOnline}
                </span>
                <span>ID-EAST v1.2</span>
              </div>
            </div>

            {/* Visual background decorations */}
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-gradient-to-tr from-cyan-400 to-blue-500 text-white rounded-xl flex items-center justify-center shadow-lg transform rotate-12 group-hover:scale-110 transition-transform hidden sm:flex">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
