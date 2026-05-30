/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  WashingMachine, 
  CheckCircle, 
  Users, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { Language, translations } from '../translations';

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const [selectedPillar, setSelectedPillar] = useState<'customers' | 'businesses' | 'environment'>('customers');
  const text = translations[language].about;

  const pillarsData = {
    customers: {
      title: text.p1,
      subtitle: text.p1Sub,
      description: text.p1Desc,
      metrics: text.p1Opts,
    },
    businesses: {
      title: text.p2,
      subtitle: text.p2Sub,
      description: text.p2Desc,
      metrics: text.p2Opts,
    },
    environment: {
      title: text.p3,
      subtitle: text.p3Sub,
      description: text.p3Desc,
      metrics: text.p3Opts,
    },
  };

  const coreTeam = [
    { 
      name: 'Diana Sterling', 
      role: language === 'id' ? 'CEO & Co-founder (Direktur Eksekutif)' : 'CEO & Co-founder', 
      bio: language === 'id' 
        ? 'Mantan direktur logistik perkotaan. Sangat berdedikasi tinggi dalam efisiensi rute nol emisi dan operasional higienis.' 
        : 'Former logistics director. Obsessed with optimizing municipal fleet routing and green laundry practices.' 
    },
    { 
      name: 'Michael Chen', 
      role: language === 'id' ? 'CTO (Direktur Teknologi)' : 'Chief of Technology', 
      bio: language === 'id' 
        ? 'Insinyur perangkat lunak terkemuka. Merancang gerbang telemetri status cuci WashEase secara real-time.' 
        : 'Full-stack software expert. Architected WashEase real-time tracking loops and secure digital payment gateways.' 
    },
    { 
      name: 'Marcus Brody', 
      role: language === 'id' ? 'VP Keberhasilan Mitra' : 'VP of Partner Success', 
      bio: language === 'id' 
        ? 'Fokus membimbing ribuan UMKM laundry lokal mengadopsi dashboard digital demi melipatgandakan keuntungan.' 
        : 'Dedicated to helping physical laundromat operators adopt digital dashboards and 1.5x their active workloads.' 
    },
  ];

  const milestones = [
    { 
      year: '2024', 
      event: language === 'id' ? 'WashEase Didirikan' : 'WashEase Founded', 
      text: language === 'id' 
        ? 'Dimulai dari alat penjemputan berbasis geolokasi sederhana untuk melayani mahasiswa dan pekerja kantoran.' 
        : 'Started as a simple on-demand pickup tool serving students and busy corporate workers.' 
    },
    { 
      year: '2025', 
      event: language === 'id' ? 'Peluncuran Dashboard Mitra Laundry' : 'The Clean Partner Dashboard Launch', 
      text: language === 'id' 
        ? 'Membuka portal dashboard bisnis Software as a Service bagi pengusaha dry-cleaning fisik.' 
        : 'Opened our enterprise backend platform to commercial physical dry cleaners.' 
    },
    { 
      year: '2026', 
      event: language === 'id' ? 'Pelacakan Real-Time & Model Berlangganan' : 'Real-Time Tracking & Premium Subscription Tiers', 
      text: language === 'id' 
        ? 'Memperkenalkan sensor IoT mesin cuci, simulasi rute transit live-map, serta skema lisensi bulanan.' 
        : 'Released delicate wash telemetry, dynamic route tracking, and subscription models.' 
    },
  ];

  return (
    <div id="about-page" className="pt-28 pb-20 space-y-24 bg-slate-50">
      
      {/* Hero Banner Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-slate-900 text-white rounded-3xl overflow-hidden p-8 sm:p-14 lg:p-20 shadow-2xl">
          {/* Background overlay decorations */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Building2 className="h-3.5 w-3.5 animate-pulse" />
              <span>{text.tag}</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {language === 'id' ? (
                <>
                  Meningkatkan Efisiensi Laundry <br />
                  Melalui <span className="text-cyan-400">Solusi Digital Modern</span>.
                </>
              ) : (
                <>
                  Scaling Laundry Efficiency <br />
                  Through <span className="text-cyan-400">Digital Innovation</span>.
                </>
              )}
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
              {text.subheadline}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Value Pillars Matrix (Bento Core Block) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {text.coreTitle}
            </h2>
            <p className="text-sm text-slate-500 font-medium">
              {text.coreSub}
            </p>
          </div>

          {/* Pillars Selectors Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-2 max-w-md mx-auto">
            {(['customers', 'businesses', 'environment'] as const).map((pillar) => (
              <button
                key={pillar}
                id={`pillar-btn-${pillar}`}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                className={`py-3 px-5 rounded-2xl text-xs font-black transition-all cursor-pointer capitalize border ${
                  selectedPillar === pillar
                    ? 'bg-cyan-500 text-slate-950 border-cyan-500 shadow-lg shadow-cyan-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {pillar === 'customers' 
                  ? (language === 'id' ? 'Bagi Pelanggan' : 'For Customers') 
                  : pillar === 'businesses' 
                    ? (language === 'id' ? 'Bagi Pemilik Usaha' : 'For Laundromats') 
                    : (language === 'id' ? 'Visi Lingkungan' : 'Sustainable Vision')}
              </button>
            ))}
          </div>

          {/* Dynamic Content Display Panel */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Copy (7 Cols) */}
            <div className="md:col-span-12 lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2">
                <WashingMachine className="h-5 w-5 text-cyan-600 animate-pulse" />
                <span className="text-[10px] font-mono font-black tracking-widest text-slate-400 uppercase">
                  {language === 'id' ? 'MATRIKS SOLUSI PINDAH AKTIF' : 'ACTIVE SOLUTION MATRIX'}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                {pillarsData[selectedPillar].title}
              </h3>
              <p className="text-xs text-cyan-600 font-black uppercase tracking-wide">
                {pillarsData[selectedPillar].subtitle}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                {pillarsData[selectedPillar].description}
              </p>
            </div>

            {/* Accent List (5 Cols) */}
            <div className="md:col-span-12 lg:col-span-5 bg-slate-900 p-6 rounded-2xl border border-slate-800 text-white space-y-4">
              <h4 className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                {language === 'id' ? 'KAPABILITAS UTAMA' : 'KEY ENHANCEMENTS'}
              </h4>
              <ul className="space-y-3">
                {pillarsData[selectedPillar].metrics.map((m: string, i: number) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span className="font-semibold">{m}</span>
                  </li>
                ))}
              </ul>
              <div className="h-px bg-slate-800" />
              <div className="text-[9px] font-mono text-slate-500 flex items-center gap-1.5 font-bold uppercase">
                <ShieldCheck className="h-4 w-4 text-teal-400" />
                <span>SSL Core Gate Operational</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Development Timeline (Vertical) */}
      <section className="bg-slate-900 text-white py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-12">
            
            {/* Header */}
            <div className="text-center space-y-3">
              <span className="text-xs font-mono font-black text-cyan-400 uppercase tracking-widest">{language === 'id' ? 'SEJARAH PERUSAHAAN' : 'COMPANY JOURNEY'}</span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">{text.timelineTitle}</h2>
              <p className="text-xs text-slate-400">{text.timelineSub}</p>
            </div>

            {/* Milestones list */}
            <div className="relative pl-6 md:pl-0 border-l md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-0.5 md:before:bg-slate-800 space-y-12">
              {milestones.map((mil, i) => {
                const isEven = i % 2 === 0;
                
                return (
                  <div key={i} className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${
                    isEven ? 'md:text-right' : ''
                  }`}>
                    {/* Circle Node */}
                    <span className="absolute -left-[30.5px] md:left-1/2 md:-translate-x-1/2 top-1.5 w-4.5 h-4.5 rounded-full bg-cyan-400 border-4 border-slate-900 shadow-md ring-4 ring-cyan-500/10 z-10" />

                    {/* Content Area */}
                    <div className={`${isEven ? 'md:col-start-1' : 'md:col-start-2'}`}>
                      <span className="text-xs font-mono font-extrabold text-cyan-400">{mil.year}</span>
                      <h4 className="text-base font-black text-white mt-1 uppercase tracking-wide">{mil.event}</h4>
                      <p className="text-xs text-slate-400 mt-2 font-medium leading-relaxed">{mil.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Our Corporate Leadership team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono font-black text-cyan-600 uppercase tracking-widest">{language === 'id' ? 'MANAJEMEN WASHEASE' : 'WASHEASE LEADERSHIP'}</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{text.leadershipTitle}</h2>
            <p className="text-sm text-slate-500">{text.leadershipSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreTeam.map((member, idx) => (
              <div
                key={idx}
                id={`team-member-${idx}`}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-lg mb-4">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-base font-black text-slate-900">{member.name}</h3>
                  <span className="text-[10px] font-mono tracking-widest text-cyan-600 font-extrabold uppercase block mt-1">
                    {member.role}
                  </span>
                  <p className="text-xs text-slate-500 mt-4 leading-relaxed font-semibold">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 text-[10px] font-mono text-slate-400 flex items-center gap-1.5 font-bold uppercase leading-none">
                  <Clock className="h-4 w-4 text-cyan-500" />
                  <span>Serving Since v1.0</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
