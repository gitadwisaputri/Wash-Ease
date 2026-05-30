/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  ClipboardCheck, 
  Compass, 
  Truck, 
  LayoutDashboard, 
  Bell, 
  CreditCard, 
  Sparkles, 
  ChevronRight, 
  MapPin, 
  ShieldCheck,
  WashingMachine,
  X,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  QrCode,
  Wallet,
  SmartphoneNfc,
  Laptop
} from 'lucide-react';
import { Language, translations } from '../translations';

interface FeaturesProps {
  onOpenOrderModal: () => void;
  onOpenTracker: () => void;
  language: Language;
}

export default function Features({ onOpenOrderModal, onOpenTracker, language }: FeaturesProps) {
  const [activeTab, setActiveTab ] = useState<'order' | 'track' | 'pickup' | 'partner' | 'notify' | 'pay'>('order');

  // Custom Interactivity states for user actions
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPayMethod, setSelectedPayMethod] = useState<'qris' | 'gopay' | 'ovo' | 'cc'>('qris');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Simulated notification overlay states
  const [showNotificationOverlay, setShowNotificationOverlay] = useState(false);
  const [notifMessage, setNotifMessage] = useState('');

  const text = translations[language].features;

  const featuresList = [
    { id: 'order' as const, icon: ClipboardCheck, color: 'from-cyan-500 to-teal-400' },
    { id: 'track' as const, icon: Compass, color: 'from-blue-500 to-indigo-600' },
    { id: 'pickup' as const, icon: Truck, color: 'from-purple-500 to-pink-600' },
    { id: 'partner' as const, icon: LayoutDashboard, color: 'from-rose-500 to-orange-500' },
    { id: 'notify' as const, icon: Bell, color: 'from-amber-500 to-yellow-500' },
    { id: 'pay' as const, icon: CreditCard, color: 'from-emerald-500 to-teal-500' },
  ];

  const handleFeatureAction = (featureId: 'order' | 'track' | 'pickup' | 'partner' | 'notify' | 'pay') => {
    // Keep activeTab aligned to preserve sandbox details matching the requested tab
    setActiveTab(featureId);

    if (featureId === 'order') {
      onOpenOrderModal();
    } else if (featureId === 'track') {
      onOpenTracker();
    } else if (featureId === 'pickup') {
      // Set storage flag that focuses and highlights the Doorset Pickup Address input
      localStorage.setItem('washease_focus_address', 'true');
      onOpenOrderModal();
    } else if (featureId === 'partner') {
      // Smooth scroll to the interactive terminal sandbox dashboard
      const el = document.getElementById('washease-terminal-dashboard');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (featureId === 'notify') {
      // Simulate real push/SMS alert banner on current screen
      setNotifMessage(
        language === 'id'
          ? '🔔 [WashEase Otomatis]: Halo Nicholas! Pakaian Anda kustom dengan ID WE-339-A2X selesai disortir higienis saringan air hangat dan siap diantar oleh kurir Sarah K. dalam 10 menit. Lacak perjalanan di we.ms/339a'
          : '🔔 [WashEase Auto]: Hi Sarah! Your premium organic clothing (WE-339-A2X) is now hygienically folded & ready for door-delivery with Courier Sarah Connor. Estimated arrival: 10 mins.'
      );
      setShowNotificationOverlay(true);
    } else if (featureId === 'pay') {
      // Trigger Digital Payments modal flow
      setPaymentSuccess(false);
      setPaymentLoading(false);
      setSelectedPayMethod('qris');
      setIsPaymentModalOpen(true);
    }
  };

  const handleProcessPayment = () => {
    setPaymentLoading(true);
    setTimeout(() => {
      setPaymentLoading(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  return (
    <section id="features" className="py-24 bg-white border-y border-slate-100 relative">
      {/* Floating Push Notification Simulation Toast */}
      {showNotificationOverlay && (
        <div className="fixed top-24 right-4 sm:right-6 z-50 max-w-sm w-full bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl p-4.5 animate-slideIn" id="live-notif-simulation-toast">
          <div className="flex justify-between items-start gap-3">
            <div className="flex gap-2.5">
              <div className="p-2 bg-gradient-to-tr from-cyan-400 to-blue-500 rounded-xl text-white shrink-0">
                <WashingMachine className="h-4.5 w-4.5 animate-spin-slow" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-black block mb-0.5">WASHEASE REAL-TIME ALERT</span>
                <p className="text-xs text-slate-200 leading-normal font-medium">{notifMessage}</p>
              </div>
            </div>
            <button
              id="notif-simulation-dismiss-btn"
              type="button"
              onClick={() => setShowNotificationOverlay(false)}
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-400">
            <span>{language === 'id' ? 'Baru saja • push gawai' : 'Just now • device alert'}</span>
            <button
              id="notif-sim-track-now"
              type="button"
              onClick={() => {
                setShowNotificationOverlay(false);
                onOpenTracker();
              }}
              className="text-cyan-400 font-extrabold cursor-pointer hover:underline"
            >
              {language === 'id' ? 'Lacak Live →' : 'Track Live →'}
            </button>
          </div>
        </div>
      )}

      {/* Interactive Digital Payment Selection Modal Form */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs" id="features-payment-modal">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setIsPaymentModalOpen(false)} />
          
          <div className="relative bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-md border border-slate-800 z-10 p-6 sm:p-8 space-y-6">
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="bg-emerald-500 text-slate-950 p-2 rounded-xl">
                  <CreditCard className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white leading-none">
                    {language === 'id' ? 'Portal Pembayaran Digital' : 'Secure Digital Payment Hub'}
                  </h3>
                  <span className="text-[9px] text-cyan-400 font-mono tracking-wide mt-1 inline-block uppercase font-bold">
                    Integrasi Gateway Multi-Sistem
                  </span>
                </div>
              </div>
              <button
                id="features-payment-close-btn"
                type="button"
                onClick={() => setIsPaymentModalOpen(false)}
                className="p-1 hover:bg-slate-850 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!paymentSuccess ? (
              <div className="space-y-5">
                {/* Simulated Rate */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">{language === 'id' ? 'NILAI INVOICE AMAN' : 'INVOICE BALANCE'}</span>
                    <span className="text-xs text-slate-500 font-mono mt-0.5 block">{language === 'id' ? 'ID PESANAN: WE-339-A2X' : 'ORDER: WE-339-A2X'}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-emerald-400 font-mono">
                      {language === 'id' ? 'Rp 37.500' : '$37.49'}
                    </span>
                    <span className="text-[9px] text-slate-500 block uppercase font-mono">{language === 'id' ? 'Termasuk Kurir' : 'Courier Inclusive'}</span>
                  </div>
                </div>

                {/* Secure Badge */}
                <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5 justify-center py-1.5 border border-emerald-500/10 bg-emerald-500/5 rounded-lg text-center font-bold">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>SSL SECURED • STANDAR KEPATUHAN PCI-DSS 256-BIT</span>
                </div>

                {/* Selections */}
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-mono block uppercase">{language === 'id' ? 'PILIH METODE PEMBAYARAN' : 'SELECT PAYMENT OPTION'}</span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id="pay-opt-qris"
                      type="button"
                      onClick={() => setSelectedPayMethod('qris')}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-2 ${
                        selectedPayMethod === 'qris'
                          ? 'border-emerald-500 bg-emerald-500/10 text-white'
                          : 'border-slate-800 hover:border-slate-750 bg-slate-950/40 text-slate-400'
                      }`}
                    >
                      <QrCode className="h-4.5 w-4.5 text-cyan-400" />
                      <div>
                        <span className="text-xs font-black block leading-none">QRIS / QR</span>
                        <span className="text-[8px] opacity-60 font-medium">Scan Otomatis</span>
                      </div>
                    </button>

                    <button
                      id="pay-opt-gopay"
                      type="button"
                      onClick={() => setSelectedPayMethod('gopay')}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-2 ${
                        selectedPayMethod === 'gopay'
                          ? 'border-emerald-500 bg-emerald-500/10 text-white'
                          : 'border-slate-800 hover:border-slate-750 bg-slate-950/40 text-slate-400'
                      }`}
                    >
                      <Wallet className="h-4.5 w-4.5 text-emerald-400" />
                      <div>
                        <span className="text-xs font-black block leading-none">GoPay</span>
                        <span className="text-[8px] opacity-60 font-medium">E-Wallet Lokal</span>
                      </div>
                    </button>

                    <button
                      id="pay-opt-ovo"
                      type="button"
                      onClick={() => setSelectedPayMethod('ovo')}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-2 ${
                        selectedPayMethod === 'ovo'
                          ? 'border-emerald-500 bg-emerald-500/10 text-white'
                          : 'border-slate-800 hover:border-slate-750 bg-slate-950/40 text-slate-400'
                      }`}
                    >
                      <SmartphoneNfc className="h-4.5 w-4.5 text-purple-400" />
                      <div>
                        <span className="text-xs font-black block leading-none">OVO Pay</span>
                        <span className="text-[8px] opacity-60 font-medium">Instan Otoritas</span>
                      </div>
                    </button>

                    <button
                      id="pay-opt-cc"
                      type="button"
                      onClick={() => setSelectedPayMethod('cc')}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-2 ${
                        selectedPayMethod === 'cc'
                          ? 'border-emerald-500 bg-emerald-500/10 text-white'
                          : 'border-slate-800 hover:border-slate-750 bg-slate-950/40 text-slate-400'
                      }`}
                    >
                      <CreditCard className="h-4.5 w-4.5 text-blue-400" />
                      <div>
                        <span className="text-xs font-black block leading-none">Kartu Kredit</span>
                        <span className="text-[8px] opacity-60 font-medium">Visa / Mastercard</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Sub-view depends on selected payment method */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-850/80 text-xs">
                  {selectedPayMethod === 'qris' && (
                    <div className="text-center space-y-3" id="payment-view-qris">
                      <p className="text-[11px] text-slate-400 font-medium">
                        {language === 'id' ? 'Pindai barcode QRIS resmi dibawah menggunakan aplikasi m-banking atau e-wallet Anda.' : 'Scan code using GoPay, ShopeePay, OVO, or bank client apps.'}
                      </p>
                      
                      {/* Styled QR Code Box built purely in CSS */}
                      <div className="bg-white p-3 rounded-2xl inline-block border border-slate-200 shadow-md">
                        <div className="w-32 h-32 bg-slate-900 rounded-lg flex flex-wrap p-2.5 relative">
                          <div className="absolute top-2.5 left-2.5 w-7 h-7 border-[3px] border-cyan-400 rounded-xs" />
                          <div className="absolute top-2.5 right-2.5 w-7 h-7 border-[3px] border-cyan-400 rounded-xs" />
                          <div className="absolute bottom-2.5 left-2.5 w-7 h-7 border-[3px] border-cyan-400 rounded-xs" />
                          <div className="absolute inset-7 border border-cyan-400/30 opacity-60 flex items-center justify-center">
                            <div className="w-3 h-3 bg-cyan-400 rounded-xs animate-pulse" />
                          </div>
                          <div className="absolute bottom-3 right-3 w-3 h-3 bg-cyan-400" />
                          <div className="absolute top-4 left-11 w-6 h-1 bg-cyan-450" />
                          <div className="absolute top-8 right-11 w-1 h-6 bg-cyan-455" />
                        </div>
                      </div>

                      <span className="text-[9px] text-cyan-400 font-mono uppercase block font-bold leading-none">NOGATEWAY REF: QRIS-99215-WE</span>
                    </div>
                  )}

                  {selectedPayMethod === 'gopay' && (
                    <div className="space-y-2 text-slate-300" id="payment-view-gopay">
                      <p className="text-[11px] text-slate-400 font-medium">
                        {language === 'id' ? 'Masukkan nomor telepon gawai terdaftar GoPay Anda untuk menerima push tagihan.' : 'Enter your registered GoPay phone number below to trigger safe prompt:'}
                      </p>
                      <input
                        id="payment-gopay-phone"
                        type="tel"
                        required
                        placeholder="e.g. +62 812-4421-331"
                        className="w-full bg-slate-900 border border-slate-800 text-xs font-bold font-mono py-2 px-3 rounded-lg text-white"
                      />
                    </div>
                  )}

                  {selectedPayMethod === 'ovo' && (
                    <div className="space-y-2 text-slate-300" id="payment-view-ovo">
                      <p className="text-[11px] text-slate-400 font-medium">
                        {language === 'id' ? 'Input OVO ID (Nomor HP) untuk menyelesaikan transaksi real-time.' : 'Input OVO account ID and complete transaction on push prompt:'}
                      </p>
                      <input
                        id="payment-ovo-phone"
                        type="tel"
                        required
                        placeholder="e.g. +62 813-8821-445"
                        className="w-full bg-slate-900 border border-slate-800 text-xs font-bold font-mono py-2 px-3 rounded-lg text-white"
                      />
                    </div>
                  )}

                  {selectedPayMethod === 'cc' && (
                    <div className="space-y-2 text-slate-300" id="payment-view-cc">
                      <div className="grid grid-cols-1 gap-2.5">
                        <input
                          id="payment-cc-number"
                          type="text"
                          required
                          placeholder="Nomor Kartu (e.g. 4111 2222 3333 4444)"
                          className="w-full bg-slate-900 border border-slate-800 text-[11px] font-bold font-mono py-2 px-3 rounded-lg text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            id="payment-cc-expiry"
                            type="text"
                            required
                            placeholder="MM/YY"
                            className="w-full bg-slate-900 border border-slate-800 text-[11px] font-bold font-mono text-center py-2 px-3 rounded-lg text-white"
                          />
                          <input
                            id="payment-cc-cvv"
                            type="password"
                            required
                            maxLength={3}
                            placeholder="CVV"
                            className="w-full bg-slate-900 border border-slate-800 text-[11px] font-bold font-mono text-center py-2 px-3 rounded-lg text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-mono uppercase text-[9px]">{language==='id'?'Enkripsi SSL 256-Bit':'256-bit ssl secure'}</span>
                  <button
                    id="payment-submit-btn"
                    type="button"
                    disabled={paymentLoading}
                    onClick={handleProcessPayment}
                    className="py-2.5 px-6 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 font-black text-xs uppercase rounded-xl tracking-wider transition-all shadow-lg cursor-pointer flex items-center gap-1.5"
                  >
                    {paymentLoading ? (
                      <>
                        <span className="h-3 w-3 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        <span>{language === 'id' ? 'Memproses...' : 'Processing...'}</span>
                      </>
                    ) : (
                      <>
                        <span>{language === 'id' ? 'Bayar Sekarang' : 'Pay Securely'}</span>
                        <ArrowRight className="h-4 w-4 text-slate-950" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-6 space-y-5 animate-fadeIn" id="payment-success-modal-view">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-8 w-8 animate-bounce" />
                </div>
                
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase block">
                    {language === 'id' ? 'PROSES SELESAI' : 'TRANSACTION AUTHORIZED'}
                  </span>
                  <h3 className="text-lg font-black text-white">{language === 'id' ? 'Pembayaran Sukses!' : 'Slight Checkout Complete!'}</h3>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto font-semibold">
                    {language === 'id' 
                      ? 'Dana sebesar Rp 37.500 telah berhasil didebit ke sistem terminal WashEase. Nomor antrean logistik Anda diprioritaskan.' 
                      : 'Invoice value of $37.49 authorized securely. Your wash cycle prioritary scheduler is verified.'}
                  </p>
                </div>

                <button
                  id="payment-modal-success-dismiss"
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="w-full py-2.5 bg-slate-800 text-white hover:bg-slate-750 font-black uppercase text-xs rounded-xl cursor-pointer"
                >
                  {language === 'id' ? 'Kembali ke Beranda' : 'Return to Panel'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-600 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{text.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {text.headline}
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            {text.subtext}
          </p>
        </div>

        {/* Feature Grid & Interactive Playground Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Feature Selector Panel (6 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuresList.map((feat) => {
              const transFeat = text.list.find((f: any) => f.id === feat.id) || text.list[0];
              const IconComponent = feat.icon;
              const isSelected = activeTab === feat.id;

              return (
                <div
                  key={feat.id}
                  id={`feature-card-${feat.id}`}
                  onClick={() => setActiveTab(feat.id)}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[220px] group ${
                    isSelected
                      ? 'border-cyan-500 bg-cyan-50/20 shadow-lg shadow-cyan-950/5'
                      : 'border-slate-200/85 hover:border-slate-300 hover:bg-slate-50 shadow-xs'
                  }`}
                >
                  <div>
                    {/* Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${feat.color} text-white shadow-md shadow-slate-100 group-hover:scale-105 transition-transform`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className={`text-[10px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded-md ${
                        isSelected ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {transFeat.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 mb-1 group-hover:text-cyan-600 transition-colors">
                      {transFeat.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-3">
                      {transFeat.description}
                    </p>
                  </div>

                  {/* HIGH INTERACTIVITY BUTTON: "Coba Sekarang" */}
                  <div className="flex justify-between items-center pt-3 border-t border-slate-100/80 mt-2">
                    <button
                      id={`features-action-${feat.id}`}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation(); // Avoid triggering card tab select trigger on clicking button
                        handleFeatureAction(feat.id);
                      }}
                      className="px-3.5 py-1.5 bg-slate-900 border border-slate-755 text-white hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-500 transition-all font-black text-[10px] uppercase rounded-lg cursor-pointer flex items-center gap-1 hover:scale-105"
                    >
                      <span>{language === 'id' ? 'Coba Sekarang' : 'Try Now'}</span>
                      <ChevronRight className="h-3 w-3 shrink-0" />
                    </button>
                    
                    <span className="text-[10px] font-mono font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {isSelected ? 'Sandbox Active' : 'Select'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feature Simulator Workspace (6 Cols) */}
          <div className="lg:col-span-6">
            <div className="bg-slate-900 text-slate-100 rounded-3xl border border-slate-800/80 shadow-2xl p-6 relative overflow-hidden min-h-[460px] flex flex-col justify-between">
              {/* Abs Decorator */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/15 rounded-full blur-3xl" />
              
              {/* Top Banner */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-[10px] font-mono font-extrabold tracking-wider text-cyan-400 uppercase">
                      {text.sandbox.title}: {
                        activeTab === 'order' ? text.tabs.order :
                        activeTab === 'track' ? text.tabs.track :
                        activeTab === 'pickup' ? text.tabs.pickup :
                        activeTab === 'partner' ? text.tabs.partner :
                        activeTab === 'notify' ? text.tabs.notify : text.tabs.pay
                      }
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded-md uppercase">Demo</span>
                </div>

                {/* TAB CONTENT: ONLINE LAUNDRY ORDERING */}
                {activeTab === 'order' && (
                  <div className="space-y-4 animate-fadeIn" id="simulator-tab-order">
                    <p className="text-xs text-slate-300">
                      {text.sandbox.orderDesc}
                    </p>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                      <div>
                        <label className="block text-[9px] font-mono font-black text-slate-400 mb-1">{text.sandbox.serviceLabel}</label>
                        <select className="w-full bg-slate-900 border border-slate-800 text-xs py-2 px-3 rounded-lg text-white font-bold cursor-pointer">
                          <option>{text.sandbox.opt1}</option>
                          <option>{text.sandbox.opt2}</option>
                          <option>{text.sandbox.opt3}</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-mono font-black text-slate-400 mb-1">{text.sandbox.detergentLabel}</label>
                          <select className="w-full bg-slate-900 border border-slate-800 text-xs py-2 px-3 rounded-lg text-white font-bold cursor-pointer">
                            <option>{text.sandbox.det1}</option>
                            <option>{text.sandbox.det2}</option>
                            <option>{text.sandbox.det3}</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] font-mono font-black text-slate-400 mb-1">{text.sandbox.speedLabel}</label>
                          <select className="w-full bg-slate-900 border border-slate-800 text-xs py-2 px-3 rounded-lg text-white font-bold cursor-pointer">
                            <option>{text.sandbox.speed1}</option>
                            <option>{text.sandbox.speed2}</option>
                          </select>
                        </div>
                      </div>

                      <button
                        id="features-sim-order-btn"
                        type="button"
                        onClick={onOpenOrderModal}
                        className="w-full mt-2 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                      >
                        {text.sandbox.launchBtn}
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: REAL TIME LAUNDRY TRACKING */}
                {activeTab === 'track' && (
                  <div className="space-y-4 animate-fadeIn" id="simulator-tab-track">
                    <p className="text-xs text-slate-300">
                      {text.sandbox.trackDesc}
                    </p>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-mono text-[9px] font-black text-slate-400">{text.sandbox.trackId}</span>
                        <span className="font-mono text-cyan-400 font-bold">WE-7493-A2X</span>
                      </div>
                      <div className="relative pl-4 border-l border-slate-800 space-y-4 shadow-2xs">
                        {text.sandbox.steps.map((step: any, i: number) => {
                          const isDone = i <= 3;
                          const isCurrent = i === 3;
                          return (
                            <div key={i} className="relative flex items-start gap-2.5">
                              <span className={`absolute -left-[20.5px] top-1.5 w-2 h-2 rounded-full ${
                                isCurrent ? 'bg-cyan-400 ring-4 ring-cyan-400/25 animate-ping' : isDone ? 'bg-cyan-500' : 'bg-slate-800'
                              }`} />
                              <div>
                                <p className={`text-[11px] font-bold ${isDone ? 'text-white' : 'text-slate-500'} ${isCurrent ? 'text-cyan-400' : ''}`}>
                                  {step.label}
                                </p>
                                <p className="text-[10px] text-slate-400">{step.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <button
                        id="features-sim-tracker-btn"
                        type="button"
                        onClick={onOpenTracker}
                        className="w-full mt-2 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                      >
                        {text.sandbox.btnLaunchTracker}
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: PICKUP & DELIVERY SERVICE */}
                {activeTab === 'pickup' && (
                  <div className="space-y-4 animate-fadeIn" id="simulator-tab-pickup">
                    <p className="text-xs text-slate-300">
                      {text.sandbox.pickupDesc}
                    </p>
                    
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                      {/* Courier Profile */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-cyan-400 text-sm border border-slate-700">
                          SK
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white uppercase">{text.sandbox.courierTitle}</h4>
                          <span className="text-[10px] text-cyan-400 font-semibold">{text.sandbox.courierSub}</span>
                        </div>
                      </div>

                      <div className="space-y-2 font-mono text-xs">
                        <div className="flex justify-between py-1 border-b border-slate-900">
                          <span className="text-slate-400">{text.sandbox.assocHub}</span>
                          <span className="text-white">Central WashEase Facility 08</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-900">
                          <span className="text-slate-400">{text.sandbox.bagBarcode}</span>
                          <span className="text-white font-bold">WE-BAG-99217</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-slate-400">{text.sandbox.optRoute}</span>
                          <span className="text-cyan-400 font-bold">{text.sandbox.routeValue}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-900 border border-slate-800 text-[10px] text-teal-400 rounded-lg flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 animate-bounce" />
                        <span>{text.sandbox.pickupTip}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: LAUNDRY PARTNER DASHBOARD */}
                {activeTab === 'partner' && (
                  <div className="space-y-4 animate-fadeIn" id="simulator-tab-partner">
                    <p className="text-xs text-slate-300">
                      {text.sandbox.partnerDesc}
                    </p>
                    
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                        <span className="text-xs text-slate-400 font-mono font-bold">{text.sandbox.partnerTerminal}</span>
                        <span className="text-[9px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-sm">{text.sandbox.partnerActive}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-slate-900 p-2.5 rounded-lg text-center border border-slate-800">
                          <div className="text-xs sm:text-xs font-black text-white">{language === 'id' ? 'Rp 14,8 M' : '$1,480'}</div>
                          <div className="text-[9px] text-slate-400 uppercase font-mono tracking-wider font-bold mt-1">{text.sandbox.revToday}</div>
                        </div>
                        <div className="bg-slate-900 p-2.5 rounded-lg text-center border border-slate-800">
                          <div className="text-xs sm:text-xs font-black text-white">42</div>
                          <div className="text-[9px] text-slate-400 uppercase font-mono tracking-wider font-bold mt-1">{text.sandbox.activeBags}</div>
                        </div>
                        <div className="bg-slate-900 p-2.5 rounded-lg text-center border border-slate-800">
                          <div className="text-xs sm:text-xs font-black text-white">88%</div>
                          <div className="text-[9px] text-slate-400 uppercase font-mono tracking-wider font-bold mt-1">{text.sandbox.machineLoad}</div>
                        </div>
                      </div>

                      {/* Active queue list */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-slate-900 rounded-lg text-[11px] leading-none">
                          <span className="font-mono text-cyan-400 font-semibold">Order #3391</span>
                          <span className="text-slate-400">{text.sandbox.orderInWash}</span>
                          <span className="text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded-xs text-[9px]">{text.sandbox.orderInWashStatus}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-slate-900 rounded-lg text-[11px] leading-none">
                          <span className="font-mono text-cyan-400 font-semibold">Order #3392</span>
                          <span className="text-slate-400">{text.sandbox.orderInQueue}</span>
                          <span className="text-slate-400 font-bold bg-slate-800 px-1.5 py-0.5 rounded-xs text-[9px]">{text.sandbox.orderInQueueStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: CUSTOMER NOTIFICATIONS */}
                {activeTab === 'notify' && (
                  <div className="space-y-4 animate-fadeIn" id="simulator-tab-notify">
                    <p className="text-xs text-slate-300">
                      {text.sandbox.notifyDesc}
                    </p>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 max-w-xs mx-auto">
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/10 text-xs">
                        <div className="flex items-start gap-2.5">
                          <div className="bg-gradient-to-tr from-cyan-400 to-blue-500 p-1.5 rounded-lg text-white">
                            <WashingMachine className="h-4 w-4 animate-spin-slow animate-pulse" />
                          </div>
                          <div className="grow">
                            <div className="flex justify-between items-center w-full">
                              <span className="font-black text-white text-[10px] tracking-wide">{text.sandbox.smsBannerTitle}</span>
                              <span className="text-[8px] text-slate-500 font-mono ml-3 font-bold uppercase">{language==='id'?'Baru Saja':'Just Now'}</span>
                            </div>
                            <p className="text-slate-300 mt-1 text-[10px] leading-normal font-sans">
                              {text.sandbox.smsBannerMsg}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/10 text-xs opacity-60">
                        <div className="flex items-start gap-2.5">
                          <div className="bg-gradient-to-tr from-cyan-400 to-blue-500 p-1.5 rounded-lg text-white">
                            <Truck className="h-4 w-4" />
                          </div>
                          <div className="grow">
                            <div className="flex justify-between items-center w-full">
                              <span className="font-black text-white text-[10px] tracking-wide">{text.sandbox.smsBannerTitle}</span>
                              <span className="text-[8px] text-slate-500 font-mono ml-3 font-bold uppercase">{language==='id'?'1 Jam Lalu':'1 Hr Ago'}</span>
                            </div>
                            <p className="text-slate-300 mt-1 text-[10px] leading-normal font-sans">
                              {text.sandbox.smsBannerMsg2}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: DIGITAL PAYMENT INTEGRATION */}
                {activeTab === 'pay' && (
                  <div className="space-y-4 animate-fadeIn" id="simulator-tab-pay">
                    <p className="text-xs text-slate-300">
                      {text.sandbox.payDesc}
                    </p>

                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                      <div className="border border-slate-800 p-3 rounded-xl bg-slate-900 flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <div className="bg-cyan-500/10 border border-cyan-500/20 p-2 rounded-lg text-cyan-400">
                            <ShieldCheck className="h-4 w-4" />
                          </div>
                          <div>
                            <h5 className="font-black text-white text-[11px] leading-none mb-1">{text.sandbox.pciTitle}</h5>
                            <span className="text-[9px] text-slate-400 font-semibold">{text.sandbox.pciSub}</span>
                          </div>
                        </div>
                        <span className="text-[9px] text-slate-500 bg-slate-950 font-mono px-2 py-0.5 rounded-sm font-bold uppercase">Secured</span>
                      </div>

                      <div className="space-y-2">
                        <div className="w-full flex justify-between text-[11px] py-1 border-b border-slate-900 font-mono">
                          <span className="text-slate-400 font-bold uppercase">{text.sandbox.subtotal}</span>
                          <span className="text-white font-medium">{language === 'id' ? 'Rp 32.500' : '$32.50'}</span>
                        </div>
                        <div className="w-full flex justify-between text-[11px] py-1 border-b border-slate-900 font-mono">
                          <span className="text-slate-400 font-bold uppercase">{text.sandbox.courierTax}</span>
                          <span className="text-white font-medium">{language === 'id' ? 'Rp 5.000' : '$4.99'}</span>
                        </div>
                        <div className="w-full flex justify-between text-xs py-1 font-mono text-cyan-400 font-black">
                          <span>{text.sandbox.totalPay}</span>
                          <span>{language === 'id' ? 'Rp 37.500' : '$37.49'}</span>
                        </div>
                      </div>

                      <button
                        id="features-sim-pay-btn"
                        type="button"
                        onClick={() => handleFeatureAction('pay')}
                        className="w-full py-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 cursor-pointer text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all"
                      >
                        {text.sandbox.btnPay}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom pitch card */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 bg-slate-950/40 p-3 rounded-xl">
                <span>{language === 'id' ? 'Suka kemudahan sistem logistik digital kami?' : 'Like this functionality? Get full logistics access.'}</span>
                <button
                  id="features-sim-try-now"
                  type="button"
                  onClick={onOpenOrderModal}
                  className="px-3.5 py-1.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-black text-[11px] rounded-lg transition-colors cursor-pointer uppercase tracking-wider shrink-0"
                >
                  {language === 'id' ? 'Daftar WashEase' : 'Join WashEase'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
