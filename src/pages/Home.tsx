/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Trash2, 
  Play, 
  WashingMachine,
  Layers,
  Activity,
  Maximize2
} from 'lucide-react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Packages from '../components/Packages';
import Testimonials from '../components/Testimonials';
import { PageType } from '../types';
import { Language, translations } from '../translations';

interface HomeProps {
  setCurrentPage: (page: PageType) => void;
  setActiveSection: (sec: string) => void;
  onOpenOrderModal: () => void;
  onOpenTracker: () => void;
  onSelectSubscriptionPackage: (packageName: string) => void;
  language: Language;
  orders: any[];
  setOrders: React.Dispatch<React.SetStateAction<any[]>>;
  activeSubscription: any;
  setActiveSubscription: React.Dispatch<React.SetStateAction<any>>;
  setTrackerIdInput: (id: string) => void;
  setTrackerActiveStep: (step: number) => void;
  setIsTrackerModalOpen: (open: boolean) => void;
}

export default function Home({
  setCurrentPage,
  setActiveSection,
  onOpenOrderModal,
  onOpenTracker,
  onSelectSubscriptionPackage,
  language,
  orders,
  setOrders,
  activeSubscription,
  setActiveSubscription,
  setTrackerIdInput,
  setTrackerActiveStep,
  setIsTrackerModalOpen
}: HomeProps) {
  const textNav = translations[language].nav;

  // Status mapping cycle: Menunggu Penjemputan -> Sedang Diproses -> Sedang Dicuci -> Sedang Diantar -> Selesai
  const statusPipeline: Array<'Menunggu Penjemputan' | 'Sedang Diproses' | 'Sedang Dicuci' | 'Sedang Diantar' | 'Selesai'> = [
    'Menunggu Penjemputan',
    'Sedang Diproses',
    'Sedang Dicuci',
    'Sedang Diantar',
    'Selesai'
  ];

  // Cycling function
  const handleCycleStatus = (orderId: string) => {
    setOrders(prevOrders => prevOrders.map(ord => {
      if (ord.orderId === orderId) {
        const currentIdx = statusPipeline.indexOf(ord.status);
        const nextIdx = (currentIdx + 1) % statusPipeline.length;
        const nextStatus = statusPipeline[nextIdx];
        
        // Return updated order
        return {
          ...ord,
          status: nextStatus
        };
      }
      return ord;
    }));
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.orderId !== orderId));
  };

  const handleLaunchTrackModal = (order: any) => {
    setTrackerIdInput(order.orderId);
    
    // Map Indonesian status to tracking stepper state
    let step = 0;
    if (order.status === 'Sedang Diproses') step = 1;
    else if (order.status === 'Sedang Dicuci') step = 2;
    else if (order.status === 'Sedang Diantar') step = 4;
    else if (order.status === 'Selesai') step = 5;
    
    setTrackerActiveStep(step);
    setIsTrackerModalOpen(true);
  };

  const handleSelectPackage = (packageName: string) => {
    onSelectSubscriptionPackage(packageName);
  };

  return (
    <div className="space-y-0" id="homepage-container">
      {/* Hero Entrance Module */}
      <Hero
        onOpenOrderModal={onOpenOrderModal}
        onExploreServices={() => {
          setCurrentPage('services');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenTracker={onOpenTracker}
        language={language}
      />

      {/* Mini About Us Summary Block on Homepage */}
      <section id="about-us-summary" className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-100/40 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-44 h-44 bg-blue-100/40 rounded-full blur-3xl" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Side: Summary copy (7 cols) */}
              <div className="lg:col-span-12 xl:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-600 animate-pulse" />
                  <span>{language === 'id' ? 'Nilai Integrasi Kami' : 'Our Shared Value'}</span>
                </div>
                
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {language === 'id' 
                    ? 'Menghubungkan Pelanggan & Pemilik Usaha Laundry melalui Solusi Digital Modern'
                    : 'Bridging Customers & Laundry Businesses through Technology'}
                </h2>
                
                <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
                  {language === 'id' 
                    ? 'WashEase adalah platform Software as a Service (SaaS) yang didesain secara revolusioner untuk meningkatkan efisiensi operasional. Kami memberdayakan rumah tangga dengan logistik digital modern, penjadwalan instan, antar-jemput pakaian otomatis, serta ketepatan pengerjaan real-time.'
                    : 'WashEase is a holistic Software as a Service digital ecosystem designed specifically to elevate laundry efficiency. We empower everyday consumers with simple automated scheduling, doorstep pickup requests, and absolute fabric visibility.'}
                </p>

                <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
                  {language === 'id' 
                    ? 'Di sisi lain, kami mendukung pertumbuhan UMKM mitra laundry lokal dengan menyediakan terminal mesin digital, analitik pendapatan, rute optimal kurir penjemput, serta kemudahan sistem pembayaran yang aman dan transparan.'
                    : 'Concurrently, we partner with independent brick-and-mortar cleaners, providing them with the state-of-the-art enterprise dispatch tools, machine analytics, and localized exposure necessary to thrive in an on-demand economy.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                        {language === 'id' ? 'Bagi Pelanggan' : 'For Everyday Consumers'}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-normal mt-0.5">
                        {language === 'id' 
                          ? 'Pesan kapan saja, pemilihan detergen ramah lingkungan, diskon berlangganan bulanan.' 
                          : 'Doorstep courier handling, organic fabric preferences, real-time live map tracking.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                        {language === 'id' ? 'Bagi Pemilik Usaha' : 'For Laundry Operators'}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-normal mt-0.5">
                        {language === 'id' 
                          ? 'Otomasi antrean rantai cuci, integrasi gerbang rupiah otomatis aman, laporan keuntungan berkala.' 
                          : 'Queue logistics automation, digital payment rails, localized promotional tools.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    id="home-about-link-btn"
                    type="button"
                    onClick={() => {
                      setCurrentPage('about');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 text-white font-black text-xs tracking-wider uppercase rounded-xl hover:bg-slate-800 transition-colors cursor-pointer group"
                  >
                    <span>{language === 'id' ? 'BACA CERITA DIGITIZING KAMI' : 'Read Our Digital Story'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Right Side: Stats Panel (5 cols) */}
              <div className="lg:col-span-12 xl:col-span-5 grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-slate-900">42,000+</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                    {language === 'id' ? 'Kantung Terdistribusi' : 'Bags Washed'}
                  </div>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-slate-900">180+</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                    {language === 'id' ? 'Mitra Terdaftar' : 'Clean Partners'}
                  </div>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center col-span-2 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-cyan-600 flex items-center justify-center gap-1.5 leading-none">
                     <span>99.9%</span>
                    <ShieldCheck className="h-5 w-5 text-emerald-500 fill-emerald-500/10" />
                  </div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-2">
                    {language === 'id' ? 'Jaminan Transaksi Aman Terlindungi' : 'Secure Transaction Guarantee'}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Main Feature List Component */}
      <Features 
        onOpenOrderModal={onOpenOrderModal} 
        onOpenTracker={onOpenTracker} 
        language={language}
      />

      {/* Service Packages Subscription Section */}
      <Packages 
        onSelectPackage={handleSelectPackage} 
        language={language}
      />

      {/* Testimonials Review Feed */}
      <Testimonials 
        language={language}
      />

      {/* HIGH-FIDELITY LIVE INTERACTIVE TERMINAL DASHBOARD (SIMULASI PERSISTED DATABASE) */}
      <section className="py-24 bg-slate-950 text-white relative border-t border-slate-900" id="washease-terminal-dashboard">
        {/* Background ambient lights */}
        <div className="absolute top-0 left-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-xs font-black uppercase tracking-wider">
              <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span>{language === 'id' ? 'TERMINAL DATA REKOMENDASI' : 'DASHBOARD LOGS'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none">
              {language === 'id' ? 'Dashboard Sandbox Interaktif' : 'Interactive Sandbox Terminal'}
            </h2>
            <p className="text-base text-slate-400 font-medium">
              {language === 'id' 
                ? 'Kelola daftar pesanan laundry, simulasikan alur status pencucian, serta lihat konfigurasi paket langganan Anda secara transparan.' 
                : 'Manage dry cleaning workloads, progress washing states, and view custom active subscriptions. High-fidelity persistence enabled.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT SIDE BLOCK: LANGGANAN AKTIF (4 COLS) */}
            <div className="lg:col-span-12 xl:col-span-4 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-6 relative overflow-hidden">
              <div className="flex items-center gap-2.5 border-b border-slate-800/80 pb-3">
                <Layers className="h-5 w-5 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wide">{language === 'id' ? 'Status Langganan SaaS' : 'SaaS Active Subscription'}</h3>
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">{language === 'id' ? 'Akses Layanan Pengguna' : 'Digital License Tier'}</span>
                </div>
              </div>

              {activeSubscription ? (
                <div className="space-y-4 animate-fadeIn">
                  <div className="p-4 bg-gradient-to-tr from-cyan-950/40 to-slate-950 rounded-2xl border border-cyan-500/40 relative overflow-hidden">
                    <div className="absolute -top-3 -right-3 w-16 h-16 bg-cyan-400/15 rounded-full blur-xl" />
                    
                    <span className="text-[9px] font-mono text-cyan-400 font-black tracking-wide uppercase bg-cyan-500/10 px-2 py-0.5 rounded-md inline-block mb-2">
                      {language === 'id' ? 'LANGGANAN AKTIF' : 'LICENSE ACTIVE'}
                    </span>
                    
                    <h4 className="text-lg font-black text-white">{activeSubscription.packageName}</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'id' 
                        ? `Terdaftar atas nama: ${activeSubscription.customerName}` 
                        : `Authorized to: ${activeSubscription.customerName}`}
                    </p>

                    <div className="mt-4 border-t border-slate-800 pt-3 flex justify-between items-center text-xs font-mono font-bold">
                      <span className="text-slate-500">{language === 'id' ? 'Tarif Tagihan' : 'Billing Rate'}</span>
                      <span className="text-cyan-400">
                        {language === 'id' ? `Rp ${activeSubscription.price}` : `$${activeSubscription.price}`} / {language === 'id' ? 'bulan' : 'month'}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between items-center text-xs font-mono font-bold">
                      <span className="text-slate-500">{language === 'id' ? 'Tanggal Aktivasi' : 'Activation Date'}</span>
                      <span className="text-slate-300">{activeSubscription.createdAt}</span>
                    </div>
                  </div>

                  <button
                    id="cancel-active-subscription-btn"
                    type="button"
                    onClick={() => {
                      if (window.confirm(language === 'id' ? 'Apakah Anda yakin ingin membatalkan paket berlangganan ini?' : 'Are you sure you want to unsubscribe from this plan?')) {
                        setActiveSubscription(null);
                        localStorage.removeItem('washease_active_subscription');
                      }
                    }}
                    className="w-full py-2.5 text-center bg-slate-950 border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-colors text-xs font-black uppercase rounded-xl cursor-pointer"
                  >
                    {language === 'id' ? 'Batal Berlangganan' : 'Unsubscribe Plan'}
                  </button>
                </div>
              ) : (
                <div className="text-center py-8 px-4 space-y-4 bg-slate-950/50 border border-slate-800/80 rounded-2xl animate-fadeIn">
                  <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-slate-300">
                      {language === 'id' ? 'Belum Ada Langganan SaaS' : 'No SaaS Subscription Active'}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-normal font-semibold">
                      {language === 'id' 
                        ? 'Pilih salah satu dari Paket Layanan (Basic, Premium, Enterprise) di atas dan konfirmasikan untuk mencoba sistem portal berlangganan digital!' 
                        : 'Select any of our tailored plans above and subscribe to authorize enterprise privileges.'}
                    </p>
                  </div>
                  
                  <button
                    id="dashboard-scroll-to-packages"
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('packages');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="py-2 px-4 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-black uppercase rounded-lg transition-colors cursor-pointer"
                  >
                    {language === 'id' ? 'Lihat Pilihan Paket' : 'Browse Service Packages'}
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT SIDE BLOCK: DAFTAR PESANAN LAUNDRY & CYCLER TEST (8 COLS) */}
            <div className="lg:col-span-12 xl:col-span-8 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-6">
              <div className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-3 border-b border-slate-800/80 pb-3" id="orders-dashboard-header">
                <div className="flex items-center gap-2.5">
                  <WashingMachine className="h-5 w-5 text-cyan-400" />
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wide">{language === 'id' ? 'Daftar Antrean & Pesanan Laundry' : 'Laundry Queue Logs'}</h3>
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">{language === 'id' ? 'Simulasi Sandbox Database Lokal' : 'Mock LocalStorage Terminal Database'}</span>
                  </div>
                </div>
                
                <button
                  id="dashboard-add-new-order-btn"
                  type="button"
                  onClick={onOpenOrderModal}
                  className="py-1.5 px-3.5 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-black text-[11px] rounded-lg cursor-pointer uppercase tracking-wider scale-95 transition-transform"
                >
                  {language === 'id' ? 'Pesan Sekarang' : 'Add Booking'}
                </button>
              </div>

              {orders.length > 0 ? (
                <div className="overflow-x-auto" id="orders-dashboard-table-container">
                  <table className="w-full text-left text-xs text-slate-400 border-collapse min-w-[640px]">
                    <thead>
                      <tr className="border-b border-slate-800/80 font-mono text-[10px] uppercase font-black tracking-wider text-slate-500">
                        <th className="py-2 pb-3">{language === 'id' ? 'KODE LOG' : 'ORDER ID'}</th>
                        <th className="py-2 pb-3">{language === 'id' ? 'PELANGGAN' : 'CLIENT'}</th>
                        <th className="py-2 pb-3">{language === 'id' ? 'PICKUP DATE' : 'PICKUP DATE'}</th>
                        <th className="py-2 pb-3 text-center">{language === 'id' ? 'BERAT/EST' : 'LOAD'}</th>
                        <th className="py-2 pb-3 text-center">{language === 'id' ? 'STATUS TAHAPAN' : 'CYCLE STATE'}</th>
                        <th className="py-2 pb-3 text-right">{language === 'id' ? 'NAV' : 'ACTIONS'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {orders.map((ord) => {
                        // Badge color parsing
                        let badgeColor = 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
                        if (ord.status === 'Sedang Diproses') {
                          badgeColor = 'bg-orange-500/10 text-orange-400 border-orange-500/20';
                        } else if (ord.status === 'Sedang Dicuci') {
                          badgeColor = 'bg-blue-500/10 text-cyan-400 border-blue-500/20';
                        } else if (ord.status === 'Sedang Diantar') {
                          badgeColor = 'bg-purple-500/10 text-purple-400 border-purple-500/20';
                        } else if (ord.status === 'Selesai') {
                          badgeColor = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
                        }

                        return (
                          <tr key={ord.orderId} className="hover:bg-white/[0.01] transition-colors font-medium">
                            <td className="py-3 font-mono text-cyan-400 font-extrabold">{ord.orderId}</td>
                            <td className="py-3">
                              <div className="text-white font-bold">{ord.customerName}</div>
                              <div className="text-[10px] text-slate-500 font-sans">{ord.phone}</div>
                            </td>
                            <td className="py-3 font-mono text-[11px] text-slate-350">{ord.pickupDate || ord.date}</td>
                            <td className="py-3 text-center font-mono">
                              <span className="text-white font-bold">{ord.weight} {language === 'id' ? 'kg' : 'lbs'}</span>
                              <div className="text-[10px] text-slate-500 truncate max-w-[100px]" title={ord.packageName}>{ord.packageName.split(' ')[0]}</div>
                            </td>
                            <td className="py-3 text-center">
                              <span className={`inline-flex items-center px-2 py-0.5 border text-[10px] font-bold rounded-full ${badgeColor}`}>
                                {ord.status}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <div className="flex items-center justify-end gap-2">
                                {/* Track link */}
                                <button
                                  id={`dashboard-track-order-${ord.orderId}`}
                                  type="button"
                                  onClick={() => handleLaunchTrackModal(ord)}
                                  className="p-1 px-2.5 bg-slate-800 border border-slate-700/80 hover:bg-slate-750 text-slate-200 text-[10px] font-extrabold uppercase rounded-md tracking-wider transition-colors cursor-pointer flex items-center gap-1"
                                  title={language === 'id' ? 'Buka Pemantau Telemetri' : 'Open GPS Telemetry'}
                                >
                                  <Maximize2 className="h-3 w-3" />
                                  <span className="opacity-0 w-0 md:opacity-100 md:w-auto">Lacak</span>
                                </button>

                                {/* Cycles next status simulator */}
                                <button
                                  id={`dashboard-cycle-status-${ord.orderId}`}
                                  type="button"
                                  onClick={() => handleCycleStatus(ord.orderId)}
                                  className="p-1 px-2.5 bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-400/20 text-cyan-400 text-[10px] font-bold rounded-md cursor-pointer flex items-center gap-1"
                                  title={language === 'id' ? 'Simulasikan Siklus Tahap Selanjutnya' : 'Advance to Next washing step (Simulate)'}
                                >
                                  <Clock className="h-3 w-3 animate-pulse" />
                                  <span className="opacity-0 w-0 md:opacity-100 md:w-auto">{language==='id'?'Kemajuan':'Advance'}</span>
                                </button>

                                {/* Delete order */}
                                <button
                                  id={`dashboard-delete-order-${ord.orderId}`}
                                  type="button"
                                  onClick={() => {
                                    if (window.confirm(language === 'id' ? `Hapus pesanan ${ord.orderId}?` : `Delete order ${ord.orderId}?`)) {
                                      handleDeleteOrder(ord.orderId);
                                    }
                                  }}
                                  className="p-1 border border-red-500/20 bg-red-500/5 hover:bg-red-500/20 text-red-400 rounded-md cursor-pointer transition-colors"
                                  title="Delete Account"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-950/40 border border-slate-850 rounded-2xl animate-fadeIn space-y-4">
                  <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <WashingMachine className="h-6 w-6" />
                  </div>
                  <div className="max-w-xs mx-auto space-y-1">
                    <p className="text-xs font-extrabold text-slate-300">
                      {language === 'id' ? 'Antrean Pesanan Kosong' : 'No Orders Found'}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-normal font-semibold">
                      {language === 'id' 
                        ? 'Gunakan form pemesanan dengan menekan tombol Pesan Sekarang di atas untuk membuat pesanan baru.' 
                        : 'Submit a laundry dispatch with our booking schedule button. The entry compiles instantly.'}
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
