/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Sparkles, ShoppingBag, Landmark, ArrowRight } from 'lucide-react';
import { Language, translations } from '../translations';

interface PackagesProps {
  onSelectPackage: (packageName: string) => void;
  language: Language;
}

export default function Packages({ onSelectPackage, language }: PackagesProps) {
  const [billingPeriod, setBillingPeriod] = useState<'month' | 'year'>('month');
  const [estimateBagsPerWeek, setEstimateBagsPerWeek] = useState(3);
  const [estimateBranches, setEstimateBranches] = useState(1);

  const text = translations[language].packages;

  // Indonesian service packages mapping
  const featuresBasic = language === 'id' ? [
    'Pemesanan online terintegrasi',
    'Customer support standar (respon tunda)',
    'Dashboard standar operasional',
    'SMS & ikon kemasan standar',
    'Hingga 100 pesanan per bulan'
  ] : [
    'Online laundry ordering system',
    'Standard customer support (under 24h response)',
    'Standard business dashboard',
    'SMS status indicators for customers',
    'Up to 100 orders processed per month'
  ];

  const featuresPremium = language === 'id' ? [
    'Tracking real-time status cucian',
    'Dashboard analitik performa usaha',
    'Promosi prioritas di lokal radius',
    'Fitur manajemen bisnis lanjutan',
    'Sistem otomasi dispatch rute kurir',
    'Dukungan hingga 3 cabang lokasi laundry',
    'Integrasi gerbang e-wallet & pembayaran'
  ] : [
    'Real-time laundry tracking with GPS simulation',
    'Advanced business analytics & live performance charts',
    'Priority promotion on local WashEase customer app',
    'Advanced business management & dispatch tools',
    'Unlimited orders processed per month',
    'Up to 3 branch locations support',
    'Standard payment gateway integrations'
  ];

  const featuresEnterprise = language === 'id' ? [
    'Dukungan multi-cabang tanpa batasan',
    'Analitik tingkat lanjut berbasis AI',
    'Integrasi bisnis penuh (Webhooks & API)',
    'Layanan dukungan khusus 24/7 dedicated',
    'Pabean gerbang instan terdedikasi',
    'White-label portal domain kustom laundry'
  ] : [
    'Unlimited branch location support (Multi-Branch)',
    'Enterprise analytics & predictive resource planning',
    'Full business integration via REST API & Webhooks',
    'First-party white-label custom domain setup',
    'Dedicated 24/7 technical support hotline',
    'Custom digital payment gateway onboarding'
  ];

  const packages = [
    {
      id: 'basic',
      name: language === 'id' ? 'Paket Basic' : 'Basic Package',
      description: language === 'id' ? 'Sempurna untuk laundry mandiri atau rintisan yang ingin mendigitalisasi pesanan.' : 'Ideal for independent laundry shops or standard single-user setups looking to go digital.',
      price: billingPeriod === 'month' 
        ? (language === 'id' ? '290.000' : '29') 
        : (language === 'id' ? '2.400.000' : '240'),
      features: featuresBasic,
      isPopular: false,
      ctaText: language === 'id' ? 'Aktifkan Paket Basic' : 'Start Basic Plan',
      icon: ShoppingBag,
      color: 'border-slate-200 hover:border-slate-300',
    },
    {
      id: 'premium',
      name: language === 'id' ? 'Paket Premium' : 'Premium Package',
      description: language === 'id' ? 'Pilihan terpopuler untuk peningkatan omzet dengan pelacakan pakaian dan alat manajemen canggih.' : 'The sweet spot for growing laundry businesses needing live tracking & deep operations management.',
      price: billingPeriod === 'month' 
        ? (language === 'id' ? '790.000' : '79') 
        : (language === 'id' ? '6.800.000' : '680'),
      features: featuresPremium,
      isPopular: true,
      ctaText: language === 'id' ? 'Mulai Berlangganan' : 'Go Premium Now',
      icon: Sparkles,
      color: 'border-cyan-500 shadow-xl shadow-cyan-950/5',
    },
    {
      id: 'enterprise',
      name: language === 'id' ? 'Paket Enterprise' : 'Enterprise Package',
      description: language === 'id' ? 'Solusi korporasi franchise raksasa dengan dukungan teknis prioritas dan integrasi API penuh.' : 'Designed for big laundry networks & franchises seeking complete integration and white-label options.',
      price: billingPeriod === 'month' 
        ? (language === 'id' ? '1.990.000' : '199') 
        : (language === 'id' ? '16.600.000' : '1660'),
      features: featuresEnterprise,
      isPopular: false,
      ctaText: language === 'id' ? 'Hubungi Penjualan' : 'Configure Enterprise',
      icon: Landmark,
      color: 'border-slate-900 shadow-xl shadow-slate-900/5',
    },
  ];

  const calcWeeklyVolume = estimateBagsPerWeek * 10; 
  const recommendedPackage = () => {
    if (estimateBranches > 2 || calcWeeklyVolume > 150) {
      return { name: language === 'id' ? 'Paket Enterprise' : 'Enterprise Package', bg: 'from-slate-900 to-slate-800', text: 'slate' };
    }
    if (calcWeeklyVolume > 40 || estimateBranches > 1) {
      return { name: language === 'id' ? 'Paket Premium' : 'Premium Package', bg: 'from-cyan-500 to-blue-600', text: 'cyan' };
    }
    return { name: language === 'id' ? 'Paket Basic' : 'Basic Package', bg: 'from-slate-600 to-slate-700', text: 'slate' };
  };

  return (
    <section id="packages" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-600 text-xs font-bold uppercase tracking-wider">
            <span>{text.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {text.headline}
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            {text.subtext}
          </p>

          {/* Billing Toggle Switch */}
          <div className="pt-4 flex items-center justify-center">
            <div className="bg-slate-200/80 p-1 rounded-2xl inline-flex items-center border border-slate-300/40">
              <button
                id="billing-toggle-month"
                type="button"
                onClick={() => setBillingPeriod('month')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  billingPeriod === 'month'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {text.monthly}
              </button>
              <button
                id="billing-toggle-year"
                type="button"
                onClick={() => setBillingPeriod('year')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingPeriod === 'year'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{text.annual}</span>
                <span className="text-[10px] bg-emerald-500 text-white font-extrabold px-1.5 py-0.5 rounded-sm">
                  {text.save}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {packages.map((pkg) => {
            const IconComponent = pkg.icon;
            
            return (
              <div
                key={pkg.id}
                id={`package-card-${pkg.id}`}
                className={`relative flex flex-col justify-between bg-white rounded-3xl p-8 border-2 transition-all duration-300 ${pkg.color} ${
                  pkg.isPopular ? 'scale-102 lg:scale-105 z-10' : ''
                }`}
              >
                {/* Popular Pill */}
                {pkg.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[11px] font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3 animate-pulse" />
                    <span>{text.popular}</span>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-xl ${pkg.isPopular ? 'bg-cyan-100 text-cyan-600' : 'bg-slate-100 text-slate-600'}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900">{pkg.name}</h3>
                      <p className="text-[10px] font-mono tracking-widest text-slate-400 font-extrabold uppercase leading-none mt-1">
                        SaaS Plan
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                      {language === 'id' ? `Rp ${pkg.price}` : `$${pkg.price}`}
                    </span>
                    <span className="text-xs sm:text-xs font-bold text-slate-500 uppercase">
                      / {billingPeriod === 'month' ? (language === 'id' ? 'bln' : 'month') : (language === 'id' ? 'thn' : 'year')}
                    </span>
                  </div>

                  <div className="h-px bg-slate-100 mb-6" />

                  {/* Feature Checkmarks */}
                  <ul className="space-y-3.5 mb-8">
                    {pkg.features.map((feat, index) => (
                      <li key={index} className="flex items-start gap-3 text-xs leading-normal">
                        <div className={`shrink-0 mt-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-white ${
                          pkg.isPopular ? 'bg-cyan-500' : 'bg-slate-700'
                        }`}>
                          <Check className="h-3 w-3" />
                        </div>
                        <span className="text-slate-600 font-semibold">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  id={`pkg-cta-${pkg.id}`}
                  type="button"
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-4 px-6 rounded-2xl font-black text-xs tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                    pkg.isPopular
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 hover:shadow-cyan-100 text-white shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200'
                  }`}
                >
                  {pkg.ctaText}
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Custom SaaS Pricing Calculator (Bento Style) */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/[0.04] rounded-full blur-2xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Form Sliders */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-bold tracking-wider text-cyan-600 uppercase">{text.calcTitle}</span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1 mb-2">Simulasi Kebutuhan</h3>
                <p className="text-xs text-slate-500 font-medium">
                  {text.calcDesc}
                </p>
              </div>

              {/* Slider 1: Average Bags per Week */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700">{text.calcSliderBags}</span>
                  <span className="text-xs sm:text-xs font-mono font-black text-cyan-700 bg-cyan-50 border border-cyan-100 px-2.5 py-1 rounded-md">
                    {estimateBagsPerWeek} kg/minggu
                  </span>
                </div>
                <input
                  id="calc-slider-bags"
                  type="range"
                  min="1"
                  max="30"
                  value={estimateBagsPerWeek}
                  onChange={(e) => setEstimateBagsPerWeek(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>

              {/* Slider 2: Branch locations */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700">{text.calcSliderBranches}</span>
                  <span className="text-xs sm:text-xs font-mono font-black text-cyan-700 bg-cyan-50 border border-cyan-100 px-2.5 py-1 rounded-md">
                    {estimateBranches} {language === 'id' ? 'Cabang' : 'branch(es)'}
                  </span>
                </div>
                <input
                  id="calc-slider-branches"
                  type="range"
                  min="1"
                  max="10"
                  value={estimateBranches}
                  onChange={(e) => setEstimateBranches(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
            </div>

            {/* Results output */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between h-full min-h-[220px]">
              <div>
                <span className="text-[10px] font-mono font-black tracking-wider text-slate-400 uppercase">
                  {text.calcRecTitle}
                </span>
                <h4 className="text-2xl font-black text-white mt-1">
                  {recommendedPackage().name}
                </h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {language === 'id' 
                    ? `Cocok secara optimal untuk kapasitas transaksi hingga ${estimateBranches * 150} pesanan per bulan di daerah Anda.` 
                    : `Fits optimal workloads of up to ${estimateBranches * 150} orders per month with optimized delivery zones.`}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-[9px] font-mono text-slate-400 uppercase font-bold">{text.calcEstInvest}</span>
                  <span className="text-xl font-black text-white">
                    {language === 'id' ? 'Rp ' : '$'}
                    {recommendedPackage().name.includes('Basic') 
                      ? packages[0].price 
                      : recommendedPackage().name.includes('Premium') 
                        ? packages[1].price 
                        : packages[2].price}
                    <span className="text-[10px] font-medium text-slate-400"> / {billingPeriod === 'month' ? (language === 'id' ? 'bln' : 'mo') : (language === 'id' ? 'thn' : 'yr')}</span>
                  </span>
                </div>

                <button
                  id="calc-cta-purchase-recommendation"
                  type="button"
                  onClick={() => onSelectPackage(recommendedPackage().name)}
                  className="px-4 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-black text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <span>{text.calcLockBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
