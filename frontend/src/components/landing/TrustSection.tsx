import React from 'react';

export const TrustSection: React.FC = () => {
  const partners = [
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
    { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Netflix', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
    { name: 'Adobe', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_2017.svg' },
    { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
    { name: 'Intel', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282020%29.svg' },
    { name: 'Spotify', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg' },
    { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
    { name: 'Cisco', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg' },
    { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' }
  ];

  return (
    <section className="py-12 border-y border-white/10 bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-8">
          Trusted by Engineering Teams & Fortune 500 Enterprises Worldwide
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-6 items-center justify-center">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-3 glass-card rounded-xl border border-white/5 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110 hover:border-brand-500/50 transition-all duration-300 cursor-pointer"
            >
              <span className="text-xs font-bold font-mono text-slate-300 hover:text-brand-400">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
