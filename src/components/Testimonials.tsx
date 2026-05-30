/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, Quote, Sparkles, Send, User } from 'lucide-react';
import { TestimonialItem } from '../types';
import { Language, translations } from '../translations';

interface TestimonialsProps {
  language: Language;
}

export default function Testimonials({ language }: TestimonialsProps) {
  const [filter, setFilter] = useState<'all' | 'customer' | 'partner'>('all');

  const text = translations[language].testimonials;

  // Custom localized base reviews
  const baseReviewsId: TestimonialItem[] = [
    {
      id: 'id-1',
      name: 'Aditya Pratama',
      role: 'Mahasiswa',
      content: 'WashEase membuat proses laundry jadi lebih mudah dan cepat.',
      rating: 5,
      avatarUrl: 'customer',
    },
    {
      id: 'id-2',
      name: 'Budi Santoso',
      role: 'Mitra Laundry',
      content: 'Bisnis laundry saya jadi lebih teratur setelah menggunakan WashEase.',
      rating: 5,
      avatarUrl: 'partner',
    },
    {
      id: 'id-3',
      name: 'Siti Rahma',
      role: 'Ibu Rumah Tangga',
      content: 'Layanan antar-jemputnya sangat tepat waktu. Pakaian dilipat dengan rapi serta beraroma organik yang tahan lama.',
      rating: 5,
      avatarUrl: 'customer',
    },
    {
      id: 'id-4',
      name: 'Rian Hidayat',
      role: 'Pemilik Express Laundry',
      content: 'Integrasi gerbang pembayaran digital sangat memudahkan pelanggan melunasi cucian seketika. Pendapatan kami naik drastis.',
      rating: 5,
      avatarUrl: 'partner',
    }
  ];

  const baseReviewsEn: TestimonialItem[] = [
    {
      id: 'en-1',
      name: 'Alex Rivera',
      role: 'Student',
      content: 'WashEase makes ordering laundry easier and faster. No more carrying heavy bags down my university stairs!',
      rating: 5,
      avatarUrl: 'customer',
    },
    {
      id: 'en-2',
      name: 'Elena Rostova',
      role: 'Laundry Partner',
      content: 'My laundry business became more organized after using WashEase. Tracking garments step-by-step is a lifesaver.',
      rating: 5,
      avatarUrl: 'partner',
    },
    {
      id: 'en-3',
      name: 'Marcus Brody',
      role: 'Business Executive',
      content: 'The Premium package subscription handles dry cleaning seamlessly. The real-time delivery notifications fit my demanding schedule.',
      rating: 5,
      avatarUrl: 'customer',
    },
    {
      id: 'en-4',
      name: 'Sarah Jenkins',
      role: 'Eco-Clean Hub Manager',
      content: 'Integrating WashEase API allowed us to automate schedule triggers. Real-time GPS dispatch keeps fuel expenses down.',
      rating: 5,
      avatarUrl: 'partner',
    }
  ];

  const [reviewsId, setReviewsId] = useState<TestimonialItem[]>(baseReviewsId);
  const [reviewsEn, setReviewsEn] = useState<TestimonialItem[]>(baseReviewsEn);

  const reviews = language === 'id' ? reviewsId : reviewsEn;

  // Form states to add custom reviews
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState(language === 'id' ? 'Mahasiswa' : 'Student');
  const [newContent, setNewContent] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newAvatarType, setNewAvatarType] = useState<'customer' | 'partner'>('customer');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newContent.trim()) return;

    const newReview: TestimonialItem = {
      id: Date.now().toString(),
      name: newName,
      role: newRole,
      content: newContent,
      rating: newRating,
      avatarUrl: newAvatarType,
    };

    if (language === 'id') {
      setReviewsId([newReview, ...reviewsId]);
    } else {
      setReviewsEn([newReview, ...reviewsEn]);
    }

    setNewName('');
    setNewContent('');
    setSuccessMsg(text.success);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const filteredReviews = reviews.filter((rev) => {
    if (filter === 'all') return true;
    if (filter === 'customer') return rev.avatarUrl === 'customer';
    if (filter === 'partner') return rev.avatarUrl === 'partner';
    return true;
  });

  return (
    <section id="testimonials" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-600 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-4 w-4 text-cyan-500 animate-pulse" />
            <span>{text.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {text.headline}
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            {text.subtext}
          </p>

          {/* Testimonial Filter Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              id="filter-testimonials-all"
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-slate-950 text-white shadow-md'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {text.filters.all} ({reviews.length})
            </button>
            <button
              id="filter-testimonials-customers"
              type="button"
              onClick={() => setFilter('customer')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                filter === 'customer'
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {text.filters.customer}
            </button>
            <button
              id="filter-testimonials-partners"
              type="button"
              onClick={() => setFilter('partner')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                filter === 'partner'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {text.filters.partner}
            </button>
          </div>
        </div>

        {/* Content Layout: 8 cols reviews, 4 cols add rating */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reviews Grid (8 Cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                id={`testimonial-card-${rev.id}`}
                className="bg-slate-50 border border-slate-200/80 p-6 rounded-2xl relative shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow group h-60"
              >
                {/* Quote Decorator */}
                <Quote className="absolute right-6 top-6 h-10 w-10 text-slate-200/50 group-hover:text-cyan-200/40 transition-colors pointer-events-none" />

                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5 mb-4">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm font-semibold leading-relaxed line-clamp-4">
                    “{rev.content}”
                  </p>
                </div>

                {/* Profile Footer */}
                <div className="flex items-center gap-3 border-t border-slate-200/60 pt-4 mt-4">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ring-2 ${
                    rev.avatarUrl === 'partner' ? 'bg-emerald-100 text-emerald-700 ring-emerald-200' : 'bg-cyan-100 text-cyan-700 ring-cyan-200'
                  }`}>
                    {rev.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900">{rev.name}</h4>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{rev.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form to submit review (4 Cols) */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="text-base font-black text-slate-900">{text.addTitle}</h3>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed mt-1">
                {text.addDesc}
              </p>
            </div>

            {successMsg && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700 rounded-xl leading-relaxed">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-[9px] font-mono font-black text-slate-400 uppercase mb-1">{text.formName}</label>
                <input
                  id="testimonial-form-name"
                  type="text"
                  required
                  placeholder="e.g. Nicholas"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-white border border-slate-200 py-2 px-3 rounded-xl text-xs sm:text-xs font-bold text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-mono font-black text-slate-400 uppercase mb-1">{text.formRole}</label>
                  <input
                    id="testimonial-form-role"
                    type="text"
                    required
                    placeholder="e.g. Mahasiswa"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="w-full bg-white border border-slate-200 py-2 px-3 rounded-xl text-xs sm:text-xs font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono font-black text-slate-400 uppercase mb-1">{text.formAvatar}</label>
                  <select
                    id="testimonial-form-avatar"
                    value={newAvatarType}
                    onChange={(e) => setNewAvatarType(e.target.value as 'customer' | 'partner')}
                    className="w-full bg-white border border-slate-200 py-2 px-3 rounded-xl text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <option value="customer">{language === 'id' ? 'Pelanggan' : 'Customer'}</option>
                    <option value="partner">{language === 'id' ? 'Mitra Wash' : 'Laundry Partner'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono font-black text-slate-400 uppercase mb-1">{text.formRating}</label>
                <div className="flex items-center gap-1.5 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      id={`star-btn-${star}`}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="cursor-pointer hover:scale-110 active:scale-95 transition-transform"
                    >
                      <Star
                        className={`h-6.5 w-6.5 ${
                          star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono font-black text-slate-400 uppercase mb-1">{text.formContent}</label>
                <textarea
                  id="testimonial-form-content"
                  rows={3}
                  required
                  placeholder={language === 'id' ? "Tulis komentar Anda tentang platform digital WashEase..." : "Write details on your experience..."}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full bg-white border border-slate-200 py-2 px-3 rounded-xl text-xs font-semibold text-slate-800"
                />
              </div>

              <button
                id="testimonial-form-submit"
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>{text.btnSubmit}</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
