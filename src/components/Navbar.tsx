/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { WashingMachine, Menu, X, ArrowRight, Sparkles, Globe } from 'lucide-react';
import { PageType } from '../types';
import { Language, translations } from '../translations';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onOpenOrderModal: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Navbar({
  currentPage,
  setCurrentPage,
  activeSection,
  setActiveSection,
  onOpenOrderModal,
  language,
  setLanguage
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const text = translations[language].nav;

  const navLinks = [
    { label: text.home, action: 'home', type: 'page' },
    { label: text.packages, action: 'packages', type: 'section' },
    { label: text.features, action: 'features', type: 'section' },
    { label: text.testimonials, action: 'testimonials', type: 'section' },
    { label: text.about, action: 'about', type: 'page' },
  ];

  const handleLinkClick = (link: { label: string; action: string; type: string }) => {
    setIsOpen(false);
    if (link.type === 'page') {
      setCurrentPage(link.action as PageType);
      setActiveSection('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('home');
      setActiveSection(link.action);
      setTimeout(() => {
        const el = document.getElementById(link.action);
        if (el) {
          const offset = 80; // height of floating navbar
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = el.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div 
            id="nav-logo"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => {
              setCurrentPage('home');
              setActiveSection('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2.5 rounded-xl shadow-md text-white group-hover:scale-105 transition-transform">
              <WashingMachine className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Wash<span className="text-cyan-600 font-extrabold">Ease</span>
              </span>
              <div className="text-[9px] font-mono tracking-widest text-cyan-600 font-black uppercase leading-3">SaaS laundry</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive =
                link.type === 'page'
                  ? currentPage === link.action
                  : currentPage === 'home' && activeSection === link.action;

              return (
                <button
                  key={link.label}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleLinkClick(link)}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-xs lg:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-cyan-600 bg-cyan-50 border border-cyan-100/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* CTA + Language Selector block */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Language Selector */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl mr-2" id="navbar-lang-container">
              <button
                id="language-switch-id-desktop"
                type="button"
                onClick={() => setLanguage('id')}
                className={`px-2 py-1 text-[10px] font-extrabold rounded-lg cursor-pointer transition-all ${
                  language === 'id' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                🇮🇩 ID
              </button>
              <button
                id="language-switch-en-desktop"
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-[10px] font-extrabold rounded-lg cursor-pointer transition-all ${
                  language === 'en' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                🇬🇧 EN
              </button>
            </div>

            <button
              id="nav-services-tab-btn"
              onClick={() => {
                setCurrentPage('services');
                setActiveSection('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-xs font-bold transition-colors cursor-pointer mr-2 px-2.5 py-2 rounded-xl ${
                currentPage === 'services' ? 'text-cyan-600 bg-cyan-50' : 'text-slate-500 hover:text-slate-950'
              }`}
            >
              {text.servicesDetail}
            </button>

            <button
              id="navbar-cta-order"
              onClick={onOpenOrderModal}
              className="relative inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-black text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-100 animate-pulse" />
              <span>{text.book}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile language button */}
            <button
              id="language-switch-mobile-toggle"
              type="button"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-black mr-1 text-slate-700 active:bg-slate-200"
            >
              {language === 'id' ? '🇮🇩 ID' : '🇬🇧 EN'}
            </button>

            <button
              id="navbar-mobile-cta"
              onClick={onOpenOrderModal}
              className="px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-sm"
            >
              {text.book}
            </button>
            <button
              id="nav-mobile-hamburger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus:outline-hidden transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" id="burger-close-icon" /> : <Menu className="h-6 w-6" id="burger-open-icon" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="navbar-mobile-drawer"
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => {
            const isActive =
              link.type === 'page'
                ? currentPage === link.action
                : currentPage === 'home' && activeSection === link.action;

            return (
              <button
                key={link.label}
                id={`nav-link-mobile-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleLinkClick(link)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                  isActive
                    ? 'text-cyan-600 bg-cyan-50 border-l-4 border-cyan-500'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="h-px bg-slate-100 my-3"></div>
          
          <button
            id="nav-link-mobile-services"
            onClick={() => {
              setIsOpen(false);
              setCurrentPage('services');
              setActiveSection('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
              currentPage === 'services' ? 'text-cyan-600 bg-cyan-50' : 'text-slate-600'
            }`}
          >
            {text.servicesDetail}
          </button>
          
          <button
            id="nav-mobile-cta-order-btn"
            onClick={() => {
              setIsOpen(false);
              onOpenOrderModal();
            }}
            className="w-full mt-3 flex items-center justify-center gap-2 px-5 py-3 text-base font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-md"
          >
            <Sparkles className="h-5 w-5 text-cyan-100" />
            <span>{text.scheduleNow}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
