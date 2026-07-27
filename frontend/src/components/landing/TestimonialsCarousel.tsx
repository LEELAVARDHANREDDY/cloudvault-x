import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const TestimonialsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        'CloudVault X replaced our legacy Dropbox and custom AWS scripts in a single weekend. The presigned S3 uploads and zero-knowledge encryption boosted our engineering efficiency by 45%.',
      author: 'Marcus Vance',
      role: 'VP of Infrastructure, CloudScale Tech',
      company: 'CloudScale Inc.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    {
      quote:
        'The password-protected share links with QR codes and automatic download limits give our enterprise financial clients complete peace of mind. Truly a million-dollar SaaS product.',
      author: 'Elena Rostova',
      role: 'Chief Security Officer, Fintech Global',
      company: 'Fintech Global',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    {
      quote:
        'Being able to stream 4K video previews directly from AWS S3 without custom proxy servers saved us thousands of dollars in server bandwidth every month.',
      author: 'David Chen',
      role: 'Head of Media Pipeline, Creative Studios',
      company: 'Creative Studios',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Customer Success Stories
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Loved by CTOs & Engineers Global
        </h2>
      </div>

      <div className="max-w-4xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl relative">
        <Quote className="w-12 h-12 text-brand-500/20 absolute top-6 left-6" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>

          <p className="text-base sm:text-xl text-slate-200 italic leading-relaxed max-w-3xl">
            "{testimonials[activeIndex].quote}"
          </p>

          <div className="flex items-center gap-4 pt-4">
            <img
              src={testimonials[activeIndex].avatar}
              alt={testimonials[activeIndex].author}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-500 shadow-neon"
            />
            <div className="text-left">
              <h4 className="text-sm font-bold text-white">{testimonials[activeIndex].author}</h4>
              <p className="text-xs text-slate-400">{testimonials[activeIndex].role}</p>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  activeIndex === idx ? 'bg-brand-400 w-8' : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
              className="p-2.5 rounded-xl glass-card hover:bg-white/10 text-slate-300 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
              className="p-2.5 rounded-xl glass-card hover:bg-white/10 text-slate-300 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
