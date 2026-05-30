/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WashingMachine, Globe, Mail, Phone, ShieldCheck, Heart } from 'lucide-react';
import { PageType } from '../types';
import { Language, translations } from '../translations';

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
  setActiveSection: (sec: string) => void;
  onOpenOrderModal: () => void;
  language: Language;
}

const footerTrans = {
  id: {
    solutionsTitle: 'Solusi Layanan',
    sol1: 'Pemesanan Laundry Online',
    sol2: 'Pelacak Status Real-Time',
    sol3: 'Pusat Dashboard Operasional',
    sol4: 'Daftar Paket Harga Berlangganan',
    companyTitle: 'Perusahaan',
    co1: 'Tentang WashEase',
    co2: 'Testimoni & Suara Pelanggan',
    newsTitle: 'Buletin Digital Terenkripsi',
    newsSub: 'Dapatkan berita logistik cerdas, laporan berkala, & tips perawatan serat kain premium gratis.',
  },
  en: {
    solutionsTitle: 'Product Solutions',
    sol1: 'Online Laundry Ordering',
    sol2: 'Real-Time Care Tracker',
    sol3: 'Enterprise Dashboard',
    sol4: 'Service Pricing Packages',
    companyTitle: 'Company',
    co1: 'About Us',
    co2: 'Customer Testimonials',
    newsTitle: 'Secure Newsletter',
    newsSub: 'Get industry-leading news about smart home logistics & laundromat growth statistics free.',
  }
};

export default function Footer({ setCurrentPage, setActiveSection, language }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subSuccess, setSubSuccess] = useState('');

  const text = translations[language].footer;
  const trans = footerTrans[language];

  const jumpToSection = (sectionId: string) => {
    setCurrentPage('home');
    setActiveSection(sectionId);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;

    setSubSuccess(language === 'id' ? 'Berlangganan Berhasil!' : 'Subscribed Successfully!');
    setNewsEmail('');
    setTimeout(() => setSubSuccess(''), 4000);
  };

  return (
    <footer id="footer" className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-900 pb-12 mb-10">
          
          {/* Col 1: Platform Identity (4 Cols) */}
          <div className="md:col-span-12 lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => jumpToSection('home')}>
              <div className="bg-cyan-500 p-2 rounded-xl text-slate-950">
                <WashingMachine className="h-5 w-5 animate-spin-slow" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                Wash<span className="text-cyan-400 font-sans">Ease</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
              {text.subtext}
            </p>

            <div className="flex items-center gap-4 text-slate-500">
              <Globe className="h-4 w-4 hover:text-white transition-colors cursor-pointer" />
              <Mail className="h-4 w-4 hover:text-white transition-colors cursor-pointer" />
              <Phone className="h-4 w-4 hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>

          {/* Col 2: Solutions Navigation (3 Cols) */}
          <div className="md:col-span-12 sm:col-span-6 lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">
              {trans.solutionsTitle}
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => jumpToSection('features')} className="hover:text-cyan-400 cursor-pointer text-left block">
                  {trans.sol1}
                </button>
              </li>
              <li>
                <button onClick={() => jumpToSection('features')} className="hover:text-cyan-400 cursor-pointer text-left block">
                  {trans.sol2}
                </button>
              </li>
              <li>
                <button onClick={() => jumpToSection('features')} className="hover:text-cyan-400 cursor-pointer text-left block">
                  {trans.sol3}
                </button>
              </li>
              <li>
                <button onClick={() => jumpToSection('packages')} className="hover:text-cyan-400 cursor-pointer text-left block">
                  {trans.sol4}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Company (2 Cols) */}
          <div className="md:col-span-12 sm:col-span-6 lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">
              {trans.companyTitle}
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button 
                  onClick={() => {
                    setCurrentPage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} 
                  className="hover:text-cyan-400 cursor-pointer text-left block"
                >
                  {trans.co1}
                </button>
              </li>
              <li>
                <button onClick={() => jumpToSection('testimonials')} className="hover:text-cyan-400 cursor-pointer text-left block">
                  {trans.co2}
                </button>
              </li>
              <li>
                <span className="text-slate-600 block">{language === 'id' ? 'Karir UMKM (Segera!)' : 'Careers (Hiring!)'}</span>
              </li>
              <li>
                <span className="text-slate-600 block">{language === 'id' ? 'Keamanan Data' : 'Privacy Security'}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter sign-up (3 Cols) */}
          <div className="md:col-span-12 lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">
              {trans.newsTitle}
            </h4>
            <p className="text-xs text-slate-400">
              {trans.newsSub}
            </p>
            
            <form onSubmit={handleNewsSubmit} className="flex flex-col gap-2">
              <div className="flex gap-2">
                <input
                  id="footer-email-input"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-xs px-2.5 py-1.5 rounded-lg text-white w-full placeholder:text-slate-600 focus:outline-hidden"
                />
                <button
                  id="footer-email-btn"
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-black text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 uppercase"
                >
                  {language === 'id' ? 'Gabung' : 'Join'}
                </button>
              </div>

              {subSuccess && (
                <div className="p-1 px-2.5 bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 rounded-lg">
                  {subSuccess}
                </div>
              )}
            </form>

            <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-mono font-bold uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>PCI COMPLIANT SECURE SSL</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-semibold">
          <div>
            © 2026 WashEase SaaS Platform. {language === 'id' ? 'Semua Hak Dilindungi.' : 'All Rights Reserved.'}
          </div>
          <div className="flex items-center gap-1.5">
            <span>{language === 'id' ? 'Dikerjakan dengan' : 'Crafted with'}</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>{language === 'id' ? 'untuk Efisiensi Laundry Nusantara' : 'for Modern Laundry Efficiency'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
