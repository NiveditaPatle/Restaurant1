
import React from 'react';
import { Award, Heart, Utensils, Star, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <header className="bg-stone-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1550966842-2849a2249865?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold serif mb-6">Our Culinary Legacy</h1>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg italic">"A passion for excellence, a commitment to local roots."</p>
        </div>
      </header>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl font-bold serif mb-8">The Story of Lumière</h2>
              <div className="space-y-6 text-stone-600 leading-relaxed text-lg">
                <p>
                  Founded a decade ago in the heart of Fine City, Lumière was born out of a shared dream between Chef Julian Rossi and Sommelier Elena Vance. They envisioned a sanctuary where French classical techniques could dance with contemporary global influences.
                </p>
                <p>
                  The name "Lumière," meaning light, represents our philosophy: bringing clarity to flavors and illuminating the artistry behind every plate. We don't believe in hiding quality behind complex layers; we believe in highlighting the natural brilliance of our ingredients.
                </p>
                <p>
                  Today, Lumière stands as a beacon of gastronomy, honored with numerous accolades but driven most by the smiles of our returning guests and the silent, satisfied nods across our candlelit tables.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000" 
                  className="rounded-3xl shadow-2xl" 
                  alt="Restaurant interior"
                />
                <div className="absolute -bottom-6 -left-6 bg-gold text-white p-8 rounded-3xl hidden md:block">
                  <div className="text-4xl font-bold serif mb-1">12+</div>
                  <div className="text-xs uppercase tracking-widest font-bold">Years of Perfection</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1000" 
              className="rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Chef Julian Rossi"
            />
            <div>
              <span className="text-gold font-bold uppercase text-sm tracking-widest mb-4 block">The Visionary</span>
              <h2 className="text-4xl font-bold serif mb-6">Chef Julian Rossi</h2>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                With a career spanning Michelin-starred kitchens in Lyon, Florence, and Tokyo, Chef Julian brings a world of experience to Lumière. His philosophy is simple: "Respect the ingredient, and it will speak for itself."
              </p>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm italic text-stone-500">
                "I view the kitchen as a studio. Every morning is a blank canvas. Every evening, we perform for our guests."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold serif mb-4">Our Values & Mission</h2>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Heart, title: 'Authenticity', text: 'We source locally, cook seasonally, and serve with heart. No shortcuts, only passion.' },
              { icon: Utensils, title: 'Innovation', text: 'While we respect tradition, we constantly push boundaries to find new culinary expressions.' },
              { icon: Award, title: 'Excellence', text: 'From the fold of the napkins to the last crumb, we strive for perfection in every detail.' }
            ].map((value, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center text-gold mx-auto mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4 serif">{value.title}</h3>
                <p className="text-stone-500">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold serif mb-4">Accolades</h2>
            <p className="text-stone-400">Recognized for our dedication to the craft.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Michelin Star', year: '2021-2024' },
              { label: 'Top 50 Restaurants', year: '2023' },
              { label: 'Wine Spectator', year: 'Grand Award' },
              { label: 'Hospitality Gold', year: 'Elite Member' }
            ].map((award, i) => (
              <div key={i} className="flex flex-col items-center p-8 bg-stone-800/50 rounded-2xl border border-stone-700/50 text-center">
                <Star className="text-gold mb-4" size={32} />
                <h4 className="font-bold mb-1">{award.label}</h4>
                <span className="text-xs text-stone-500 uppercase tracking-widest">{award.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
