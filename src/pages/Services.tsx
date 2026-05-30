/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  WashingMachine, 
  MapPin, 
  Clock, 
  ChevronDown, 
  Play, 
  Pause, 
  RefreshCw, 
  DollarSign,
  Info
} from 'lucide-react';
import { Language, translations } from '../translations';

interface ServicesProps {
  language: Language;
}

export default function Services({ language }: ServicesProps) {
  // Simulator States
  const [orderQuery, setOrderQuery] = useState('WE-7493-A2X');
  const [activeStep, setActiveStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const simInterval = useRef<NodeJS.Timeout | null>(null);

  // Success message after booking
  const [bookSuccess, setBookSuccess] = useState('');

  const text = translations[language].services;

  const trackerStagesId = [
    { name: 'Pesanan Disetujui', desc: 'Sistem SaaS memverifikasi penjadwalan dan kurir disiapkan.', code: 'SYS-LOG: DISPATCHED', icon: Clock },
    { name: 'Kurir Sedang Menjemput', desc: 'Kurir kami (Sarah K.) dalam perjalanan membawa wadah kedap air.', code: 'SYS-LOG: DRIVER_LOAD', icon: MapPin },
    { name: 'Pencucian Kustom Higienis', desc: 'Pakaian dipisah sesuai instruksi, detergen ramah lingkungan terlarut.', code: 'SYS-LOG: ROTATING_WASH_LIVE', icon: WashingMachine },
    { name: 'Penyetrikaan & Pelipatan Presisi', desc: 'Disetrika uap antibakteri lalu dilipat manual dengan kertas organik.', code: 'SYS-LOG: TEXTILE_FOLD', icon: CheckCircle2 },
    { name: 'Kurir Mengantar', desc: 'Rantai pengantar memindahkan cucian rapi menuju koordinat hunian.', code: 'SYS-LOG: EN_ROUTE', icon: MapPin },
    { name: 'Terkirim Selesai', desc: 'Verifikasi drop-off dengan foto bukti pengantaran terunggah aman.', code: 'SYS-LOG: SUCCESSFUL_DROP', icon: CheckCircle2 }
  ];

  const trackerStagesEn = [
    { name: 'Order Approved', desc: 'SaaS scheduling is verified and dispatch logs launched.', code: 'SYS-LOG: DISPATCHED', icon: Clock },
    { name: 'Courier Pickup', desc: 'Sarah K. arrived and gathered eco-baskets with barcode scanner.', code: 'SYS-LOG: DRIVER_LOAD', icon: MapPin },
    { name: 'Custom Wash Cycle', desc: 'Delicate fabrics are sorted, eco-detergent infused, washed at 30°C.', code: 'SYS-LOG: ROTATING_WASH_LIVE', icon: WashingMachine },
    { name: 'Aesthetic Premium Fold', desc: 'Delicates hand-folded, wrapped in organic biodegradable paper.', code: 'SYS-LOG: TEXTILE_FOLD', icon: CheckCircle2 },
    { name: 'Out for Delivery', desc: 'Couriers load optimized vehicle routes targeting your coordinates.', code: 'SYS-LOG: EN_ROUTE', icon: MapPin },
    { name: 'Delivered', desc: 'Drop-off verified with confirmation picture. Logged successfully.', code: 'SYS-LOG: SUCCESSFUL_DROP', icon: CheckCircle2 }
  ];

  const trackerStages = language === 'id' ? trackerStagesId : trackerStagesEn;

  useEffect(() => {
    if (isSimulating) {
      simInterval.current = setInterval(() => {
        setActiveStep((prev) => {
          if (prev >= trackerStages.length - 1) {
            setIsSimulating(false);
            if (simInterval.current) clearInterval(simInterval.current);
            return prev;
          }
          return prev + 1;
        });
      }, 3500); 
    } else {
      if (simInterval.current) clearInterval(simInterval.current);
    }

    return () => {
      if (simInterval.current) clearInterval(simInterval.current);
    };
  }, [isSimulating, trackerStages.length]);

  const handleResetSimulation = () => {
    setIsSimulating(false);
    setActiveStep(0);
  };

  // Pricing calculator states
  const [clothesWeight, setClothesWeight] = useState(15);
  const [worryFreeInsurance, setWorryFreeInsurance] = useState(true);
  const [detergentOption, setDetergentOption] = useState<'standard' | 'botanical' | 'perfume-free'>('botanical');
  const [washSpeed, setWashSpeed] = useState<'standard' | 'express'>('standard');

  const getDetergentLabel = (opt: string) => {
    if (language === 'id') {
      if (opt === 'standard') return 'Standar Detergen Lavender';
      if (opt === 'botanical') return 'Botanikal Alami Bebas Iritasi (Rekomendasi)';
      return 'Bebas Pewangi / Hiposensitif';
    } else {
      if (opt === 'standard') return 'Standard Lavender Wash';
      if (opt === 'botanical') return 'Premium Bio-Scent Botanical';
      return 'Hypoallergenic/Fragrance-Free';
    }
  };

  const getUnitRate = () => {
    if (language === 'id') {
      return detergentOption === 'botanical' ? 14500 : detergentOption === 'perfume-free' ? 12500 : 11500;
    } else {
      return detergentOption === 'botanical' ? 1.45 : detergentOption === 'perfume-free' ? 1.25 : 1.15;
    }
  };

  const getDeliveryRate = () => {
    if (language === 'id') {
      return washSpeed === 'express' ? 15000 : 7500;
    } else {
      return washSpeed === 'express' ? 9.99 : 4.99;
    }
  };

  const getInsuranceCost = () => {
    if (language === 'id') {
      return worryFreeInsurance ? 3500 : 0;
    } else {
      return worryFreeInsurance ? 2.50 : 0.00;
    }
  };

  const estimatedTotal = (clothesWeight * getUnitRate()) + getDeliveryRate() + getInsuranceCost();

  // FAQ states
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqsId = [
    {
      q: 'Bagaimana fungsi pelacakan waktu nyata (real-time) WashEase bekerja?',
      a: 'Kami mengintegrasikan log status terminal dari setiap mitra laundry andalan. Ketika kurir memindai kode batang di gerbang cuci atau kurir meluncur menuju alamat Anda, status langsung diperbarui di portal Anda.'
    },
    {
      q: 'Berapakah waktu penyelesaian laundry rata-rata?',
      a: 'Untuk paket ekspres, kami menjamin pakaian selesai bersih rapi dan diantar kembali ke hunian Anda dalam waktu kurang dari 12 jam. Layanan standar rata-rata membutuhkan waktu maksimal 24 jam.'
    },
    {
      q: 'Bagaimana usaha laundry lokal mendaftar menjadi SaaS mitra?',
      a: 'Sangat mudah! Anda hanya perlu mendaftarkan nama badan laundry, memilih salah satu paket layanan langganan WashEase di dashboard mitra, lalu sistem penjemput pesanan langsung menghubungkan Anda ke konsumen radius terdekat.'
    },
    {
      q: 'Apakah detergen ramah lingkungan dan instruksi perawatan kain sensitif didukung?',
      a: 'Tentu saja. Konsumen dapat secara fleksibel menyetel preferensi alergi detergen, instruksi setrika uap, temperatur air ramah rajutan, hingga wewangian botanikal kesukaan langsung saat melakukan Checkout.'
    }
  ];

  const faqsEn = [
    {
      q: 'How does the WashEase real-time tracking function actually operate?',
      a: 'We implement hardware-partner status log systems. Each physical dry cleaning machine or delivery truck updates their respective API terminal. Customers receive custom step-by-step progress alerts on web or mobile instantly as clothes transition between cycles.'
    },
    {
      q: 'What is the standard turnaround time for clothing loads?',
      a: 'Our Standard Care turnaround speed is guaranteed under 24 hours from pickup. For premium expedited workloads, our Express Speed pack achieves full collection, sanitizing washing, packaging, and redelivery in less than 12 hours.'
    },
    {
      q: 'How can small laundry centers onboard as partners?',
      a: 'Partner dry cleaners register localized terminal domains, install the official WashEase Hub dashboard app, configure machines and active areas, and begin instantly receiving digital scheduling alerts from nearby zip codes.'
    },
    {
      q: 'Are custom eco-detergents and delicate care instructions supported?',
      a: 'Absolutely. During our dynamic checkout scheduling, users specify water temperature preferences, starch requests, fragrance-free constraints, and standard botanical infusions.'
    }
  ];

  const faqs = language === 'id' ? faqsId : faqsEn;

  const handleBookWithInvoice = () => {
    const formattedTotal = language === 'id' ? `Rp ${estimatedTotal.toLocaleString()}` : `$${estimatedTotal.toFixed(2)}`;
    const msg = language === 'id'
      ? `Pesanan berhasil disimulasikan! Tagihan sebesar ${formattedTotal} dimasukkan dalam antrean terminal digital.`
      : `Sample booking order registered successfully! Total: ${formattedTotal} is logged on security terminal.`;
    setBookSuccess(msg);
    setTimeout(() => setBookSuccess(''), 6000);
  };

  return (
    <div id="services-page" className="pt-28 pb-20 space-y-24 bg-slate-50">
      
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-4 w-4 text-cyan-500 animate-pulse" />
            <span>{text.bannerTag}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none">
            {text.bannerTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            {text.bannerSub}
          </p>
        </div>
      </section>

      {/* Interactive Feature 1: Live Stepper Logistics Tracker */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Col: Setup & Controls (5 Cols) */}
            <div className="lg:col-span-12 xl:col-span-5 bg-slate-900 text-slate-100 p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <div className="bg-cyan-500/20 p-2 rounded-xl text-cyan-400">
                    <WashingMachine className="h-5 w-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">{text.simTitle}</h3>
                    <span className="text-[10px] font-mono tracking-wider text-slate-400 block uppercase font-bold">{text.simSub}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                  {text.simDesc}
                </p>

                <div className="space-y-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div>
                    <label className="block text-[9px] font-mono text-slate-400 font-black uppercase mb-1">{language === 'id' ? 'NOMOR PELACAKAN MOCK' : 'MOCK TRACKING NUMBER'}</label>
                    <input
                      id="services-tracker-id-input"
                      type="text"
                      className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-xs font-mono text-cyan-450 font-extrabold focus:outline-hidden"
                      value={orderQuery}
                      onChange={(e) => setOrderQuery(e.target.value)}
                    />
                  </div>
                  
                  <div className="flex gap-2.5">
                    {!isSimulating ? (
                      <button
                        id="services-btn-start-simulation"
                        type="button"
                        onClick={() => setIsSimulating(true)}
                        className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Play className="h-3.5 w-3.5 fill-slate-950" />
                        <span>{language === 'id' ? 'Aktifkan Sim' : 'Activate Sim'}</span>
                      </button>
                    ) : (
                      <button
                        id="services-btn-pause-simulation"
                        type="button"
                        onClick={() => setIsSimulating(false)}
                        className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 cursor-pointer text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Pause className="h-3.5 w-3.5 fill-slate-950" />
                        <span>{language === 'id' ? 'Jeda Sim' : 'Pause Sim'}</span>
                      </button>
                    )}

                    <button
                      id="services-btn-reset-simulation"
                      type="button"
                      onClick={handleResetSimulation}
                      className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors cursor-pointer"
                      title={language === 'id' ? 'Reset Siklus' : 'Reset Timeline'}
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* simulated log status indicator */}
              <div className="mt-8 border-t border-slate-800 pt-4 flex justify-between items-center text-[10px] font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
                  {isSimulating ? (language === 'id' ? 'LOG AKTIF MENTRANSMIT' : 'TRANSMITTING SIM TELEMETRY') : (language === 'id' ? 'LOG DIHENTIKAN SEMENTARA' : 'TELEMETRY PAUSED')}
                </span>
                <span>ID: {orderQuery}</span>
              </div>
            </div>

            {/* Right Col: Interactive Grid Progress (7 Cols) */}
            <div className="lg:col-span-12 xl:col-span-7 p-8 bg-white flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest leading-none mb-4">
                  {language === 'id' ? 'ALUR STATE PELAKSANA CUCI' : 'REAL-TIME PIPELINE FEED'}
                </h4>

                <div className="relative pl-6 border-l-2 border-slate-100 space-y-6">
                  {trackerStages.map((stage, idx) => {
                    const isPassed = idx < activeStep;
                    const isCurrent = idx === activeStep;
                    const isFuture = idx > activeStep;

                    return (
                      <div key={idx} className="relative flex items-start gap-4">
                        {/* Bullet Circle */}
                        <span className={`absolute -left-[30.5px] top-1 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          isPassed 
                            ? 'bg-cyan-500 border-cyan-500 text-white shadow-xs shadow-cyan-500' 
                            : isCurrent 
                            ? 'bg-slate-900 border-slate-900 text-white ring-4 ring-slate-200 animate-pulse' 
                            : 'bg-white border-slate-200'
                        }`} />

                        <div className={`transition-opacity duration-300 ${isFuture ? 'opacity-30' : 'opacity-100'}`}>
                          <div className="flex items-center gap-2">
                            <span className={`font-extrabold text-sm sm:text-base ${isCurrent ? 'text-slate-900' : 'text-slate-700'}`}>
                              {stage.name}
                            </span>
                            {isCurrent && (
                              <span className="text-[8px] font-mono bg-cyan-100 text-cyan-700 font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                                {language === 'id' ? 'Langkah Saat Ini' : 'Current State'}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 mt-1 font-semibold leading-relaxed">{stage.desc}</p>
                          {isCurrent && (
                            <div className="mt-2 text-[9px] font-mono text-slate-500 bg-slate-50 border border-slate-200 p-2 rounded-lg inline-flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-pulse" />
                              <span>{stage.code}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Complete state badge */}
              {activeStep === trackerStages.length - 1 && (
                <div className="mt-6 p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fadeIn">
                  <div className="text-xs font-semibold">
                    <p className="font-extrabold text-slate-900">{language === 'id' ? 'Selesai Terantarkan!' : 'Delivery Loop Accomplished!'}</p>
                    <p className="text-emerald-700 mt-0.5">{language === 'id' ? 'Seluruh kantung pakaian telah diproses sanitasi, dilipat, dan diserahkan.' : 'Your package is dropped off and logged correctly.'}</p>
                  </div>
                  <button
                    id="services-tracker-done-reset-btn"
                    type="button"
                    onClick={handleResetSimulation}
                    className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-emerald-300 text-slate-800 font-black text-[10px] rounded-lg cursor-pointer uppercase tracking-wider shrink-0"
                  >
                    {language === 'id' ? 'Ulangi Sim' : 'Simulate Again'}
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Feature 2: High-Fidelity Dry Cleaning Weights Pricing Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Calculator Settings (7 Cols) */}
            <div className="lg:col-span-12 xl:col-span-7 p-8 space-y-8">
              <div>
                <span className="text-xs font-mono font-bold text-cyan-600 uppercase tracking-widest">{language==='id'?'ALAT KALKULASI':'ESTIMATION TOOL'}</span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">{language === 'id' ? 'Kalkulator Berat & Tarif Pakaian' : 'Laundry Volume Rate Estimator'}</h3>
                <p className="text-xs text-slate-500 leading-normal font-medium mt-1">
                  {language === 'id' 
                    ? 'Geser timbangan berat pakaian Anda di bawah ini dan pilih detergen premium serta kecepatan pengantaran untuk melihat simulasi tarif tagihan.' 
                    : 'Adjust custom weights and configurations. Our algorithm automatically parses localized courier tolls, detergent taxes and delicate care layers.'}
                </p>
              </div>

              {/* Slider Weight selection */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-700">{language === 'id' ? 'Estimasi berat cucian:' : 'Estimated wash weight:'}</span>
                  <span className="font-mono bg-cyan-50 border border-cyan-100 text-cyan-700 font-extrabold px-3 py-1 rounded-md text-sm">
                    {clothesWeight} {language === 'id' ? 'kg' : 'lbs'}
                  </span>
                </div>
                <input
                  id="services-calc-slider-weight"
                  type="range"
                  min="3"
                  max="40"
                  value={clothesWeight}
                  onChange={(e) => setClothesWeight(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono font-bold uppercase">
                  <span>3 {language === 'id' ? 'kg (Mini Kustom)' : 'lbs (Mini)'}</span>
                  <span>20 {language === 'id' ? 'kg (Keluarga Standar)' : 'lbs (Family)'}</span>
                  <span>40 {language === 'id' ? 'kg (Komersial Laundry)' : 'lbs (Commercial)'}</span>
                </div>
              </div>

              {/* Select configurations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Detergent Type selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-750">{language === 'id' ? 'Pilihan Formula Detergen:' : 'Premium fabric detergent:'}</label>
                  <select
                    id="services-calc-detergent"
                    value={detergentOption}
                    onChange={(e) => setDetergentOption(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold text-slate-800 focus:outline-hidden"
                  >
                    <option value="standard">{language === 'id' ? 'Standar Lavender (Rp 11.500/kg)' : 'Standard Lavender Wash ($1.15/lb)'}</option>
                    <option value="botanical">{language === 'id' ? 'Botanikal Premium (Rp 14.500/kg)' : 'Premium Bio-Scent Botanical ($1.45/lb)'}</option>
                    <option value="perfume-free">{language === 'id' ? 'Hipoalergenik Sensitif (Rp 12.500/kg)' : 'Hypoallergenic/Fragrance-Free ($1.25/lb)'}</option>
                  </select>
                </div>

                {/* Wash Speed selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-750">{language === 'id' ? 'Kecepatan Proses Pengerjaan:' : 'Turnaround Speed Pack:'}</label>
                  <div className="flex gap-2 bg-slate-100/80 p-1 rounded-xl border border-slate-200">
                    <button
                      id="services-calc-speed-standard"
                      type="button"
                      onClick={() => setWashSpeed('standard')}
                      className={`flex-1 py-2 px-3 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                        washSpeed === 'standard' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {language === 'id' ? 'Standard (24 Jam)' : 'Standard (24h)'}
                    </button>
                    <button
                      id="services-calc-speed-express"
                      type="button"
                      onClick={() => setWashSpeed('express')}
                      className={`flex-1 py-1.5 px-3 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                        washSpeed === 'express' ? 'bg-cyan-500 text-slate-950' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {language === 'id' ? 'Express (<12 Jam)' : 'Express (<12h)'}
                    </button>
                  </div>
                </div>

              </div>

              {/* Insurance option */}
              <div className="flex items-center justify-between p-4 bg-cyan-50/40 rounded-2xl border border-cyan-100/50">
                <div className="flex items-start gap-3">
                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                    <span className="block font-black text-slate-900">{language === 'id' ? 'Tambahkan Proteksi Kain Aman Bebas Khawatir (Rp 3.500)' : 'Add Worry-Free Fabric Insurance (+$2.50)'}</span>
                    {language === 'id' ? 'Menjamin perlindungan warna pudar, rajutan sobek, atau benang longgar hingga Rp 2,5 Juta.' : 'Covers clothing thread tearing, lost items, and fabric color bleeding up to $250.'}
                  </p>
                </div>
                <input
                  id="services-calc-insurance-checkbox"
                  type="checkbox"
                  checked={worryFreeInsurance}
                  onChange={(e) => setWorryFreeInsurance(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 cursor-pointer rounded-sm"
                />
              </div>
            </div>

            {/* Bill Output Invoice (5 Cols) */}
            <div className="lg:col-span-12 xl:col-span-5 bg-slate-900 text-slate-100 p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase font-bold">
                    {language === 'id' ? 'ESTIMASI RINCIAN TAGIHAN' : 'ESTIMATED INVOICE'}
                  </span>
                  <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase">SSL Secured Gate</span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">{language === 'id' ? `TARIF CUCIAN (${clothesWeight} kg)` : `CLOTHES RATE (${clothesWeight} lbs)`}</span>
                    <span className="text-white font-extrabold">{language === 'id' ? `Rp ${(clothesWeight * getUnitRate()).toLocaleString()}` : `$${(clothesWeight * getUnitRate()).toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">{language==='id'?'STRUKTUR FORMULA':'DETERGENT RATE'}</span>
                    <span className="text-slate-350">{getDetergentLabel(detergentOption)}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">{language==='id'?'KURIER ANTAR-JEMPUT':'COURIER SERVICE TAX'}</span>
                    <span className="text-white font-extrabold">{language === 'id' ? `Rp ${getDeliveryRate().toLocaleString()}` : `$${getDeliveryRate().toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">{language === 'id' ? 'ASURANSI PROTEKSI KAIN' : 'FABRIC SHIELD INSURANCE'}</span>
                    <span className="text-white font-extrabold">{language === 'id' ? `Rp ${getInsuranceCost().toLocaleString()}` : `$${getInsuranceCost().toFixed(2)}`}</span>
                  </div>

                  <div className="pt-3 flex justify-between items-center text-sm font-bold text-cyan-400">
                    <span>{language === 'id' ? 'TOTAL ESTIMASI TAGIHAN' : 'ESTIMATED BILL TOTAL'}</span>
                    <span className="text-xl sm:text-2xl font-black text-white flex items-center leading-none">
                      {language === 'id' ? 'Rp' : <DollarSign className="h-4 w-4 text-cyan-400 inline" />}
                      {language === 'id' ? estimatedTotal.toLocaleString() : estimatedTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* simulated Booking Prompt */}
              <div className="mt-8">
                {bookSuccess && (
                  <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-bold text-emerald-400 rounded-xl leading-relaxed flex items-start gap-2">
                    <Info className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                    <span>{bookSuccess}</span>
                  </div>
                )}
                
                <p className="text-[10px] text-slate-400 mb-3 text-center leading-relaxed">
                  {language === 'id' 
                    ? 'Syarat dan Ketentuan berlaku. Penjemputan dalam radius operasional menggunakan timbangan tera berkalibrasi tinggi.' 
                    : 'This estimated invoice will be loaded into the payment provider instantly. Courier Sarah K. will pick up clothes and print standard tagging barcodes.'}
                </p>
                <button
                  id="services-calc-invoice-booking-btn"
                  type="button"
                  onClick={handleBookWithInvoice}
                  className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  {language === 'id' ? 'PINDAH PESANAN DENGAN INVOICE' : 'Book Pickup With Invoice'}
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Accordion FAQs Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold text-cyan-600 uppercase tracking-widest">{language === 'id' ? 'ADA PERTANYAAN?' : 'HAVE QUESTIONS?'}</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{language === 'id' ? 'Tanya Jawab Umum (FAQ)' : 'Frequently Asked Questions'}</h2>
            <p className="text-sm text-slate-500 font-medium">{language === 'id' ? 'Kejelasan diagnostik platform SaaS, penagihan invoice, pengoperasian mesin cuci mitra, dan jaminan keamanan pakaian Anda.' : 'Clear diagnostics on our SaaS platform, billing pipelines, machine operations, and fabric safety.'}</p>
          </div>

          {/* Accordion Grid */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div
                  key={idx}
                  id={`faq-item-${idx}`}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    id={`faq-toggle-${idx}`}
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 px-6 text-left flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 leading-normal">
                      {faq.q}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`} />
                  </button>

                  {isOpen && (
                    <div className="pb-6 px-6 font-semibold text-xs text-slate-500 border-t border-slate-100 pt-4 leading-relaxed animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
