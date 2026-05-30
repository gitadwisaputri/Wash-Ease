/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  WashingMachine, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  RefreshCw,
  Sparkles,
  Mail,
  Phone,
  User,
  BadgeAlert
} from 'lucide-react';
import { PageType } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Footer from './components/Footer';
import { Language, translations } from './translations';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [activeSection, setActiveSection] = useState<string>('');
  const [language, setLanguage] = useState<Language>('id'); // Default to Indonesian
  
  // Modals & Interactivity States
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);
  
  // Interactive Booking Form States
  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const [orderWeight, setOrderWeight] = useState(10);
  const [orderPlan, setOrderPlan] = useState('Sanitized Standard Wash');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderPickupDate, setOrderPickupDate] = useState(new Date().toISOString().substring(0, 10));
  const [bookedReceipt, setBookedReceipt] = useState<any | null>(null);

  // Quick Toast Notification State (Non-blocking Iframe alternative to window.alert)
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persistent Simulated Database State Sync
  const [orders, setOrders] = useState<any[]>(() => {
    const saved = localStorage.getItem('washease_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [
      {
        orderId: 'WE-339-A2X',
        customerName: 'Nicholas Mahardika',
        phone: '+62 812-4421-331',
        address: 'Jl. Jenderal Sudirman No. 45, Jakarta Selatan',
        weight: 8,
        packageName: 'Delicates Organic Botanical Wash',
        status: 'Sedang Dicuci',
        pickupDate: '2026-05-26',
        notes: 'Lipat manual rapi, jangan disetrika kencang',
        totalCost: 'Rp 101.000',
        time: '14:22:15',
        date: '2026-05-25'
      },
      {
        orderId: 'WE-102-MTR',
        customerName: 'Andi Pratama',
        phone: '+62 813-8821-445',
        address: 'Depok Town Square, Blok B No. 3',
        weight: 15,
        packageName: 'Heavy Beddings Care',
        status: 'Menunggu Penjemputan',
        pickupDate: '2026-05-27',
        notes: 'Jemput jam 10 pagi, bawa timbangan sendiri ya',
        totalCost: 'Rp 185.000',
        time: '09:15:00',
        date: '2026-05-25'
      }
    ];
  });

  const [activeSubscription, setActiveSubscription] = useState<any>(() => {
    const saved = localStorage.getItem('washease_active_subscription');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return null;
  });

  // Custom Subscription selection modal states
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);
  const [selectedSubPackage, setSelectedSubPackage] = useState<any>(null);
  const [subName, setSubName] = useState('');
  const [subPhone, setSubPhone] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('washease_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (activeSubscription) {
      localStorage.setItem('washease_active_subscription', JSON.stringify(activeSubscription));
    } else {
      localStorage.removeItem('washease_active_subscription');
    }
  }, [activeSubscription]);

  // Toast automatic dismiss
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Transients for Doorstep Pickup Service targeting the address form field
  useEffect(() => {
    if (isOrderModalOpen) {
      if (localStorage.getItem('washease_focus_address') === 'true') {
        const timer = setTimeout(() => {
          const el = document.getElementById('order-modal-address-input');
          if (el) {
            el.focus();
            // Pulse standard indicator
            el.classList.add('ring-4', 'ring-cyan-500/40', 'border-cyan-500');
            setTimeout(() => {
              el.classList.remove('ring-4', 'ring-cyan-500/40');
            }, 3000);
          }
          localStorage.removeItem('washease_focus_address');
        }, 300);
        return () => clearTimeout(timer);
      }
    }
  }, [isOrderModalOpen]);

  // Quick Tracker States
  const [trackerIdInput, setTrackerIdInput] = useState('WE-339-A2X');
  const [trackerActiveStep, setTrackerActiveStep] = useState(2); // Washing
  const [isLiveSimulatingInModal, setIsLiveSimulatingInModal] = useState(false);
  const [trackerTimer, setTrackerTimer] = useState<NodeJS.Timeout | null>(null);

  const t = translations[language].modals || (translations[language] as any).modal;

  const modalStagesId = [
    { label: 'Pesanan Terkonfirmasi', desc: 'Sistem SaaS memverifikasi antrean cuci.', done: true },
    { label: 'Kurir Dijadwalkan', desc: 'Sarah K. meluncur ke alamat penjemputan Anda.', done: true },
    { label: 'Pencucian Higienis Basah', desc: 'Pakaian diputar dalam mesin cuci dengan air hangat.', done: true, current: true },
    { label: 'Penyetrikaan Manual Presisi', desc: 'Pakaian disetrika uap antibakteri andalan.', done: false },
    { label: 'Kurir Mengantarkan', desc: 'Logistik rute meluncur kembali membawa cucian rapi.', done: false },
    { label: 'Diterima Selesai', desc: 'Foto bukti tanda serah terima pakaian terunggah.', done: false },
  ];

  const modalStagesEn = [
    { label: 'Booking Approved', desc: 'SaaS scheduling pipeline cleared', done: true },
    { label: 'Courier Scheduled', desc: 'Sarah K. is dispatching to pick up garments', done: true },
    { label: 'Wet Sanitizing Wash', desc: 'Clothes in wash chamber with organic botanical soap', done: true, current: true },
    { label: 'Fabric Aesthetic Fold', desc: 'Delicate hand fold and eco-pack wraps', done: false },
    { label: 'Out for Courier Delivery', desc: 'Eco-vehicle tracking route calculation', done: false },
    { label: 'Delivered', desc: 'Success drop-off image verification log', done: false },
  ];

  const modalStages = language === 'id' ? modalStagesId : modalStagesEn;

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderName.trim() || !orderAddress.trim() || !orderPhone.trim()) {
      return;
    }

    const mockId = `WE-${Math.floor(100 + Math.random() * 900)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
    const ratePerUnit = language === 'id' ? 12000 : 1.25;
    const itemSubtotal = orderWeight * ratePerUnit;
    const courierTax = language === 'id' ? 5000 : 4.99;
    const grandTotal = itemSubtotal + courierTax;

    const receipt = {
      orderId: mockId,
      customerName: orderName,
      phone: orderPhone,
      address: orderAddress,
      weight: orderWeight,
      packageName: orderPlan,
      totalCost: language === 'id' ? `Rp ${grandTotal.toLocaleString()}` : `$${grandTotal.toFixed(2)}`,
      time: new Date().toLocaleTimeString(),
      date: new Date().toLocaleDateString(),
      pickupDate: orderPickupDate,
      notes: orderNotes || (language === 'id' ? 'Catatan default higienis.' : 'Care handles standard fold.'),
      status: 'Menunggu Penjemputan' as const
    };

    // Prepend to simulated database state
    setOrders(prev => [receipt, ...prev]);

    // Show visual receipt modal
    setBookedReceipt(receipt);
    setTrackerIdInput(mockId);
    setTrackerActiveStep(0); // Starts on order approved

    // Display localized "Order successfully created" transient toast
    setToastMessage(language === 'id' ? '✓ Pesanan berhasil dibuat!' : '✓ Order created successfully!');
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
    setBookedReceipt(null);
    setOrderName('');
    setOrderPhone('');
    setOrderAddress('');
    setOrderWeight(10);
    setOrderNotes('');
    setOrderPickupDate(new Date().toISOString().substring(0, 10));
  };

  const handleLaunchSimulatorFromReceipt = () => {
    setIsOrderModalOpen(false);
    setIsTrackerModalOpen(true);
    setTrackerActiveStep(0);
    setIsLiveSimulatingInModal(true);
  };

  const handleSelectSubscriptionPackage = (packageName: string) => {
    let price = '790.000';
    let features: string[] = [];
    let id = 'premium';
    
    if (packageName.toLowerCase().includes('basic') || packageName.toLowerCase().includes('dasar')) {
      price = '290.000';
      id = 'basic';
      features = language === 'id' ? [
        'Pemesanan online terintegrasi',
        'Customer support standar (respon tunda)',
        'Dashboard standar operasional'
      ] : [
        'Online laundry ordering system',
        'Standard customer support',
        'Standard business dashboard'
      ];
    } else if (packageName.toLowerCase().includes('enterprise') || packageName.toLowerCase().includes('korporasi')) {
      price = '1.990.000';
      id = 'enterprise';
      features = language === 'id' ? [
        'Dukungan multi-cabang tanpa batasan',
        'Analitik tingkat lanjut berbasis AI',
        'Integrasi bisnis penuh (Webhooks & API)'
      ] : [
        'Unlimited multi-branch support',
        'AI enterprise analytics',
        'REST API & Webhook integrations'
      ];
    } else {
      features = language === 'id' ? [
        'Tracking real-time status cucian',
        'Dashboard analitik performa usaha',
        'Promosi prioritas di radius lokal'
      ] : [
        'Real-time GPS tracking',
        'Deep operations analytics charts',
        'Local prioritary client marketing'
      ];
    }

    setSelectedSubPackage({
      id,
      name: packageName,
      price,
      features
    });
    setSubName('');
    setSubPhone('');
    setSubEmail('');
    setSubSuccess(false);
    setIsSubModalOpen(true);
  };

  const handleConfirmSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim() || !subPhone.trim() || !subEmail.trim()) {
      return;
    }

    const subDetails = {
      packageName: selectedSubPackage.name,
      price: selectedSubPackage.price,
      customerName: subName,
      createdAt: new Date().toLocaleDateString(),
      email: subEmail,
      phone: subPhone
    };

    setActiveSubscription(subDetails);
    setSubSuccess(true);
    setToastMessage(language === 'id' ? '✓ Langganan SaaS aktif!' : '✓ SaaS Subscription activated!');
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-cyan-500 selection:text-white" id="washease-root-container">
      {/* Floating Header Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenOrderModal={() => setIsOrderModalOpen(true)}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Dynamic Animated Toast Notification Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-700/80 text-cyan-400 font-extrabold text-xs sm:text-sm shadow-xl px-5 py-3 rounded-full flex items-center gap-2.5"
            id="global-system-toast"
          >
            <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Responsive Routing Canvas */}
      <main className="grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            id="rendering-router-viewport"
          >
            {currentPage === 'home' && (
              <Home
                setCurrentPage={setCurrentPage}
                setActiveSection={setActiveSection}
                onOpenOrderModal={() => setIsOrderModalOpen(true)}
                onOpenTracker={() => setIsTrackerModalOpen(true)}
                onSelectSubscriptionPackage={handleSelectSubscriptionPackage}
                language={language}
                orders={orders}
                setOrders={setOrders}
                activeSubscription={activeSubscription}
                setActiveSubscription={setActiveSubscription}
                setTrackerIdInput={setTrackerIdInput}
                setTrackerActiveStep={setTrackerActiveStep}
                setIsTrackerModalOpen={setIsTrackerModalOpen}
              />
            )}
            
            {currentPage === 'about' && <About language={language} />}
            
            {currentPage === 'services' && <Services language={language} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Shared Footer block */}
      <Footer
        setCurrentPage={setCurrentPage}
        setActiveSection={setActiveSection}
        onOpenOrderModal={() => setIsOrderModalOpen(true)}
        language={language}
      />

      {/* MODAL 1: INTERACTIVE FREE BOOKING SCHEDULER */}
      <AnimatePresence>
        {isOrderModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs" id="order-modal-overlay">
            {/* Backdrop click to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={handleCloseOrderModal} />

            {/* Content card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative bg-white text-slate-900 rounded-3xl shadow-2xl overflow-hidden w-full max-w-xl border border-slate-150 z-10"
              id="order-modal-content-card"
            >
              {/* Receipt screen vs form screen */}
              {!bookedReceipt ? (
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Header */}
                  <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2.5 rounded-xl text-white">
                        <WashingMachine className="h-5 w-5 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-slate-900 leading-none">
                          {language === 'id' ? 'Buat Pesanan Laundry' : t.scheduleTitle}
                        </h3>
                        <span className="text-[10px] text-slate-400 font-mono tracking-wide mt-1 inline-block uppercase font-bold">
                          {language === 'id' ? 'FORM ISIAN DIGITAL RESMI' : t.scheduleSub}
                        </span>
                      </div>
                    </div>
                    <button
                      id="order-modal-close-btn"
                      type="button"
                      onClick={handleCloseOrderModal}
                      className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-850 rounded-lg cursor-pointer transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Form - Exactly 7 Interactive Fields */}
                  <form onSubmit={handleCreateOrder} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Field 1: Customer Name */}
                      <div>
                        <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                          {language === 'id' ? 'Nama Pelanggan *' : t.formName}
                        </label>
                        <input
                          id="order-modal-name-input"
                          type="text"
                          required
                          placeholder="e.g. Nicholas Mahardika"
                          value={orderName}
                          onChange={(e) => setOrderName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-cyan-500 focus:outline-1"
                        />
                      </div>
                      
                      {/* Field 2: Phone number */}
                      <div>
                        <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                          {language === 'id' ? 'Nomor Telepon Kontak *' : t.formPhone}
                        </label>
                        <input
                          id="order-modal-phone-input"
                          type="tel"
                          required
                          placeholder="e.g. +62 812-4421-331"
                          value={orderPhone}
                          onChange={(e) => setOrderPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-cyan-500 focus:outline-1"
                        />
                      </div>
                    </div>

                    {/* Field 3: Pickup door address */}
                    <div>
                      <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                        {language === 'id' ? 'Alamat Penjemputan Doorstep *' : t.formAddress}
                      </label>
                      <input
                        id="order-modal-address-input"
                        type="text"
                        required
                        placeholder="e.g. Jl. Jenderal Sudirman No. 45, Jakarta Selatan"
                        value={orderAddress}
                        onChange={(e) => setOrderAddress(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-cyan-500 focus:outline-1"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Field 4: Service Type selector */}
                      <div>
                        <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                          {language === 'id' ? 'Jenis Layanan Laundry' : t.formConf}
                        </label>
                        <select
                          id="order-modal-plan-select"
                          value={orderPlan}
                          onChange={(e) => setOrderPlan(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 cursor-pointer focus:outline-hidden"
                        >
                          <option value="Sanitized Standard Wash">
                            {language === 'id' ? 'Standar Higienis (Rp 12,000/kg)' : 'Standard Sanitized ($1.20/lb)'}
                          </option>
                          <option value="Delicates Organic Botanical Wash">
                            {language === 'id' ? 'Organik Botanikal (Rp 15,000/kg)' : 'Delicates Botanical ($1.50/lb)'}
                          </option>
                          <option value="Heavy Beddings Care">
                            {language === 'id' ? 'Mencuci Selimut/Bedding (Flat-rate)' : 'Blankets Bed-Care (Flat rating)'}
                          </option>
                        </select>
                      </div>

                      {/* Field 5: Estimated weight kg */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] font-mono font-black text-slate-400 uppercase">
                            {language === 'id' ? 'Berat Pakaian (kg)' : 'Estimated Weight'}
                          </label>
                          <span className="text-xs font-bold text-cyan-700 font-mono bg-cyan-50 px-3 py-0.5 rounded border border-cyan-150 inline-block">
                            {orderWeight} {language === 'id' ? 'kg' : 'lbs'}
                          </span>
                        </div>
                        <input
                          id="order-modal-weight-slider"
                          type="range"
                          min="2"
                          max="40"
                          value={orderWeight}
                          onChange={(e) => setOrderWeight(Number(e.target.value))}
                          className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer accent-cyan-500"
                        />
                      </div>
                    </div>

                    {/* Field 6: Pickup Date (REQUIRED) */}
                    <div>
                      <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                        {language === 'id' ? 'Tanggal Penjemputan *' : 'Pickup Date *'}
                      </label>
                      <input
                        id="order-modal-pickup-date"
                        type="date"
                        required
                        value={orderPickupDate}
                        onChange={(e) => setOrderPickupDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-850 focus:bg-white focus:outline-cyan-500 focus:outline-1"
                      />
                    </div>

                    {/* Field 7: Additional notes */}
                    <div>
                      <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                        {language === 'id' ? 'Catatan Tambahan' : t.formNotes}
                      </label>
                      <textarea
                        id="order-modal-notes-textarea"
                        rows={2}
                        placeholder={language === 'id' ? 'Tulis instruksi khusus kain (misal: lipat manual, pewangi lavender...)' : 'e.g. Air dry organic cotton shirts...'}
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 py-2 px-3 rounded-xl text-xs font-semibold text-slate-850 focus:bg-white focus:outline-cyan-500 focus:outline-1"
                      />
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-400 font-mono leading-none">
                        <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
                        <span>SSL SECURED</span>
                      </div>
                      <button
                        type="submit"
                        id="order-modal-submit-btn"
                        className="py-3 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-xs uppercase rounded-xl tracking-wide transition-all shadow-md cursor-pointer flex items-center gap-1"
                      >
                        <span>{language === 'id' ? 'Kirim Pesanan' : t.btnSubmit}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="p-6 sm:p-8 space-y-6 animate-fadeIn" id="order-modal-receipt-view">
                  {/* Receipt display layout */}
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-250 text-emerald-500 flex items-center justify-center mx-auto mb-2">
                      <CheckCircle2 className="h-7 w-7 animate-bounce" />
                    </div>
                    <span className="text-[10px] font-mono font-black tracking-widest text-emerald-500 uppercase">
                      {language === 'id' ? 'PESANAN BERHASIL DIBUAT' : 'BOOKING ACCOMPLISHED'}
                    </span>
                    <h3 className="text-xl font-black text-slate-900">{language === 'id' ? t.receiptTitle : 'Order Dispatch Ready'}</h3>
                    <p className="text-xs text-slate-500 font-semibold">{t.receiptSub}</p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl font-mono text-xs text-slate-600 space-y-2.5">
                    <div className="flex justify-between py-1 border-b border-slate-200/40">
                      <span>{language === 'id' ? 'NOMOR TANDA TERIMA' : t.receiptOrder}</span>
                      <span className="text-cyan-600 font-black">{bookedReceipt.orderId}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200/40">
                      <span>{language === 'id' ? 'NAMA PELANGGAN' : t.receiptName}</span>
                      <span className="text-slate-900 font-black">{bookedReceipt.customerName}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200/40">
                      <span>{language === 'id' ? 'ALAMAT PENJEMPUTAN' : t.receiptAddress}</span>
                      <span className="text-slate-900 font-semibold truncate max-w-[240px]">{bookedReceipt.address}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200/40">
                      <span>{language === 'id' ? 'TANGGAL PENJEMPUTAN' : 'PICKUP DATE'}</span>
                      <span className="text-slate-900 font-semibold">{bookedReceipt.pickupDate}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200/40">
                      <span>{language === 'id' ? 'BERAT / LAYANAN' : t.receiptPlan}</span>
                      <span className="text-slate-900">{bookedReceipt.weight} {language === 'id' ? 'kg' : 'lbs'} ({bookedReceipt.packageName})</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200/50 text-[11px] text-cyan-600 font-black">
                      <span>{language === 'id' ? 'ESTIMASI TOTAL TAGIHAN' : t.receiptPlan}</span>
                      <span>{bookedReceipt.totalCost}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex gap-3">
                    <button
                      id="receipt-modal-close-btn"
                      type="button"
                      onClick={handleCloseOrderModal}
                      className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                    >
                      {t.dismiss}
                    </button>
                    <button
                      id="receipt-modal-track-btn"
                      type="button"
                      onClick={handleLaunchSimulatorFromReceipt}
                      className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>{language === 'id' ? 'Lacak Secara Live' : t.trackLive}</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: INTERACTIVE SUBSCRIPTION FLOW MODAL (CONFIRM PAGE FOR BASIC/PREMIUM/ENTERPRISE) */}
      <AnimatePresence>
        {isSubModalOpen && selectedSubPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs" id="sub-modal-overlay">
            {/* Backdrop click to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsSubModalOpen(false)} />

            {/* Content card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-lg border border-slate-800 z-10"
              id="sub-modal-content-card"
            >
              {!subSuccess ? (
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Header */}
                  <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="bg-cyan-500 text-slate-950 p-2 rounded-xl">
                        <Sparkles className="h-5 w-5 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white leading-none">
                          {language === 'id' ? `Berlangganan ${selectedSubPackage.name}` : `Activate ${selectedSubPackage.name}`}
                        </h3>
                        <span className="text-[10px] text-cyan-400 font-mono tracking-wide mt-1 inline-block uppercase font-bold">
                          {language === 'id' ? 'Konfirmasi Portal Berlangganan' : 'Secure Enterprise Gateway'}
                        </span>
                      </div>
                    </div>
                    <button
                      id="sub-modal-close-btn"
                      type="button"
                      onClick={() => setIsSubModalOpen(false)}
                      className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg cursor-pointer transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Plan Specs Overview Box */}
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 space-y-3.5">
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 font-black uppercase inline-block">
                      {language === 'id' ? 'RINCIAN LAYANAN TERPILIH' : 'SELECTED PLAN PRIVILEGES'}
                    </span>
                    
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-xl font-extrabold text-white">{selectedSubPackage.name}</h4>
                      <div className="text-right">
                        <span className="text-lg font-black text-cyan-400">
                          {language === 'id' ? `Rp ${selectedSubPackage.price}` : `$${selectedSubPackage.price}`}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold block">
                          / {language === 'id' ? 'bulan' : 'month'}
                        </span>
                      </div>
                    </div>

                    <div className="h-px bg-slate-800/80" />

                    <ul className="space-y-2">
                      {selectedSubPackage.features.map((feat: string, index: number) => (
                        <li key={index} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                          <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Customer Information Form */}
                  <form onSubmit={handleConfirmSubscription} className="space-y-4">
                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                          {language === 'id' ? 'Nama Pelanggan / Usaha *' : 'Subscriber Full Name *'}
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                          <input
                            id="sub-modal-name-input"
                            type="text"
                            required
                            placeholder={language === 'id' ? 'e.g. Nicholas Mahardika' : 'e.g. Sarah Connor'}
                            value={subName}
                            onChange={(e) => setSubName(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 py-2.5 pl-10 pr-4 rounded-xl text-xs font-bold text-slate-200 focus:outline-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                            {language === 'id' ? 'Email Aktivasi *' : 'Activation Email *'}
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                            <input
                              id="sub-modal-email-input"
                              type="email"
                              required
                              placeholder="e.g. partner@washease.co"
                              value={subEmail}
                              onChange={(e) => setSubEmail(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 py-2.5 pl-10 pr-4 rounded-xl text-xs font-bold text-slate-200 focus:outline-cyan-400"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-black text-slate-400 uppercase mb-1">
                            {language === 'id' ? 'Nomor Telepon Kontak *' : 'Contact Phone *'}
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                            <input
                              id="sub-modal-phone-input"
                              type="tel"
                              required
                              placeholder="e.g. +62 813-8821-445"
                              value={subPhone}
                              onChange={(e) => setSubPhone(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 py-2.5 pl-10 pr-4 rounded-xl text-xs font-bold text-slate-200 focus:outline-cyan-400"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500 font-mono">
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        <span>256-BIT ENCRYPED</span>
                      </div>
                      
                      <button
                        type="submit"
                        id="sub-modal-confirm-btn"
                        className="py-3 px-6 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-black text-xs uppercase rounded-xl tracking-wider transition-all shadow-lg cursor-pointer flex items-center gap-1.5"
                      >
                        <span>{language === 'id' ? 'Konfirmasi Berlangganan' : 'Secure Subscribe'}</span>
                        <ArrowRight className="h-4 w-4 text-slate-950" />
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="p-8 text-center space-y-6 animate-fadeIn" id="sub-modal-receipt-view">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-8 w-8 animate-bounce" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase">
                      {language === 'id' ? 'TRANSAKSI SELESAI' : 'TRANSACTION COMPLETE'}
                    </span>
                    <h3 className="text-xl font-black text-white">{language === 'id' ? 'Konfirmasi Langganan Sukses!' : 'SaaS Active Confirmed!'}</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                      {language === 'id' 
                        ? 'Terima kasih telah bergabung dengan WashEase. Paket SaaS berlangganan Anda telah diotorisasi dan tercatat secara real-time di database.' 
                        : 'Your service license is verified. Privilege metrics are now synchronized to your live local terminal database.'}
                    </p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl text-[11px] font-mono text-slate-400 space-y-2.5">
                    <div className="flex justify-between border-b border-slate-800 pb-2">
                      <span>{language === 'id' ? 'PAKET LAYANAN' : 'SERVICE TIER'}</span>
                      <span className="text-white font-black">{selectedSubPackage.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800 pb-2">
                      <span>{language === 'id' ? 'NAMA PELANGGAN' : 'CUSTOMER NAME'}</span>
                      <span className="text-white font-black">{subName}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800 pb-2">
                      <span>{language === 'id' ? 'EMAIL STRIPE' : 'GATEWAY EMAIL'}</span>
                      <span className="text-cyan-400">{subEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === 'id' ? 'TAGIHAN BULANAN' : 'ESTIMATED BILL'}</span>
                      <span className="text-white font-extrabold">{language === 'id' ? `Rp ${selectedSubPackage.price}` : `$${selectedSubPackage.price}`}</span>
                    </div>
                  </div>

                  <button
                    id="sub-modal-dismiss-btn"
                    type="button"
                    onClick={() => {
                      setIsSubModalOpen(false);
                      // Scroll to terminal overview
                      const el = document.getElementById('washease-terminal-dashboard');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 bg-slate-800 text-white hover:bg-slate-700 transition-colors rounded-xl text-xs font-black uppercase cursor-pointer"
                  >
                    {language === 'id' ? 'Mulai Eksplorasi Terminal Sandbox' : 'Open Local Terminal'}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* MODAL 2: FLOATING DYNAMIC MULTI-STAGE TRACKER OVERLAY WITH AUTO TICK TIMER */}
      <AnimatePresence>
        {isTrackerModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs" id="tracker-modal-overlay">
            {/* Backdrop click to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsTrackerModalOpen(false)} />

            {/* Tracker card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative bg-white text-slate-900 rounded-3xl shadow-2xl overflow-hidden w-full max-w-lg border border-slate-150 z-10 p-6 sm:p-8 space-y-6"
              id="tracker-modal-content-card"
            >
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="bg-slate-900 p-2.5 rounded-xl text-cyan-400">
                    <WashingMachine className="h-5 w-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 leading-none">{language === 'id' ? 'Pemantau Telemetri Global' : 'Global Telemetry Tracker'}</h3>
                    <span className="text-[10px] font-mono text-cyan-600 font-extrabold tracking-wide mt-1 inline-block uppercase">{language === 'id' ? 'DATA EXCEL KURIER AKTIF' : 'Live Dispatch Telemetry'}</span>
                  </div>
                </div>
                <button
                  id="tracker-modal-close-btn"
                  type="button"
                  onClick={() => setIsTrackerModalOpen(false)}
                  className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-855 rounded-lg cursor-pointer transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Status input bar */}
              <div className="bg-slate-50 p-4 rounded-2xl flex flex-col sm:flex-row gap-3 items-center justify-between border border-slate-200/55 text-xs">
                <div className="w-full text-center sm:text-left">
                  <span className="block text-[9px] font-mono text-slate-400 uppercase font-black">{language === 'id' ? 'ID NOMOR AKTIF' : 'CURRENT KEY ID'}</span>
                  <span className="text-slate-900 font-mono font-black text-sm">{trackerIdInput}</span>
                </div>
                
                {/* Simulated live auto ticker controls */}
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    id="tracker-modal-sim-trigger"
                    type="button"
                    onClick={() => {
                      if (!isLiveSimulatingInModal) {
                        setIsLiveSimulatingInModal(true);
                        const tm = setInterval(() => {
                          setTrackerActiveStep((prev) => {
                            if (prev >= modalStages.length - 1) {
                              setIsLiveSimulatingInModal(false);
                              return prev;
                            }
                            return prev + 1;
                          });
                        }, 3000);
                        setTrackerTimer(tm);
                      } else {
                        setIsLiveSimulatingInModal(false);
                        if (trackerTimer) clearInterval(trackerTimer);
                      }
                    }}
                    className={`flex-1 sm:flex-none text-[10px] font-black tracking-wider uppercase px-4 py-2.5 rounded-xl cursor-pointer border ${
                      isLiveSimulatingInModal
                        ? 'bg-amber-500 text-slate-950 border-amber-500 animate-pulse'
                        : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    {isLiveSimulatingInModal 
                      ? (language === 'id' ? 'Jeda Progress' : 'Pause Auto-progress') 
                      : (language === 'id' ? 'Uji Otomatis' : 'Auto Simulate')}
                  </button>

                  <button
                    id="tracker-modal-reset-btn"
                    type="button"
                    onClick={() => {
                      setIsLiveSimulatingInModal(false);
                      if (trackerTimer) clearInterval(trackerTimer);
                      setTrackerActiveStep(0);
                    }}
                    className="p-2.5 border border-slate-200 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors text-slate-600"
                    title="Reset to Approved"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Steps display list */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none block">
                  {language === 'id' ? 'STATUS TINGKATAN SIKLUS CUCIAN' : 'CYCLE STAGES STATUS FEED'}
                </span>

                <div className="relative pl-5 border-l border-slate-100 space-y-4">
                  {modalStages.map((stage, i) => {
                    const isPassed = i < trackerActiveStep;
                    const isCurrent = i === trackerActiveStep;
                    const isFuture = i > trackerActiveStep;

                    return (
                      <div key={i} className="relative flex items-start gap-3 text-xs">
                        <span className={`absolute -left-[25px] top-1 w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                          isPassed
                            ? 'bg-cyan-500 border-cyan-500 text-white font-black text-[9px]'
                            : isCurrent
                            ? 'bg-slate-950 border-slate-900 ring-4 ring-slate-150 animate-pulse'
                            : 'bg-white border-slate-200'
                        }`} />

                        <div className={`transition-opacity ${isFuture ? 'opacity-30' : 'opacity-100'}`}>
                          <div className="flex items-center gap-1.5 font-bold">
                            <span className={isCurrent ? 'text-slate-950 font-extrabold' : 'text-slate-600'}>{stage.label}</span>
                            {isCurrent && (
                              <span className="text-[8px] font-mono bg-cyan-100 text-cyan-700 font-extrabold px-1.5 py-0.5 rounded-sm uppercase">{language === 'id' ? 'AKTIF' : 'ACTIVE'}</span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 font-semibold leading-normal mt-0.5">{stage.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Complete state */}
              {trackerActiveStep === modalStages.length - 1 && (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-150 text-center animate-fadeIn">
                  <p className="text-xs font-black text-slate-900">{language === 'id' ? 'Selesai Terantarkan!' : 'WashEase Order Complete!'}</p>
                  <p className="text-[11px] text-emerald-700 leading-normal mt-0.5">
                    {language === 'id' 
                      ? 'Pakaian bersih wangi dan higienis Anda telah diserahkan di alamat penjemputan dengan aman. Terima kasih!' 
                      : 'The garments are sanitized, folded aesthetically, and dropped off successfully. Thanks for using WashEase!'}
                  </p>
                </div>
              )}

              {/* Close footer link */}
              <div className="flex gap-2 pt-2 border-t border-slate-100 text-xs">
                <button
                  id="tracker-modal-dismiss"
                  type="button"
                  onClick={() => setIsTrackerModalOpen(false)}
                  className="w-full py-3.5 bg-slate-950 hover:bg-slate-850 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  {language === 'id' ? 'Tutup Pemantau Pakaian' : 'Close Tracker Board'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
