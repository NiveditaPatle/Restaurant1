
import React from 'react';
import { Star, MessageCircle, ExternalLink, Quote } from 'lucide-react';
import { REVIEWS_DATA } from '../constants';

const Reviews: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase text-xs tracking-widest mb-4 block">Kind words</span>
          <h1 className="text-5xl font-bold serif mb-6">Guest Testimonials</h1>
          <div className="flex justify-center items-center gap-3">
             <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="#C5A059" color="#C5A059" />)}
             </div>
             <span className="font-bold text-lg">4.9/5 based on 250+ reviews</span>
          </div>
        </div>

        {/* Featured Review */}
        <div className="mb-20">
          <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl border border-stone-100 relative overflow-hidden">
             <Quote className="absolute top-10 right-10 text-stone-50 w-32 h-32 -z-0" />
             <div className="relative z-10 max-w-3xl">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#C5A059" color="#C5A059" />)}
                </div>
                <p className="text-2xl md:text-3xl italic serif text-stone-800 leading-relaxed mb-8">
                  "Lumière isn't just a meal; it's a choreographed performance of taste. The way the staff handles even the smallest details makes you feel truly special. The Truffle Burrata changed my perspective on appetizers forever."
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-xl">
                      MC
                   </div>
                   <div>
                      <h4 className="font-bold text-lg">Michael Chen</h4>
                      <p className="text-stone-400 text-sm">Elite Travel & Food Critic</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {REVIEWS_DATA.map(review => (
            <div key={review.id} className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="#C5A059" color="#C5A059" />)}
                </div>
                <p className="text-stone-600 mb-6 italic">"{review.content}"</p>
              </div>
              <div className="flex items-center gap-3">
                <img src={review.avatar} className="w-10 h-10 rounded-full grayscale" alt={review.author} />
                <div className="text-sm">
                  <h5 className="font-bold">{review.author}</h5>
                  <span className="text-xs text-stone-400">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
          {/* Duplicate some for visual bulk */}
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-stone-100/50 p-8 rounded-3xl border border-dashed border-stone-200 flex flex-col items-center justify-center text-center">
               <MessageCircle size={32} className="text-stone-300 mb-4" />
               <p className="text-stone-400 text-sm mb-0 italic">Share your experience on Google or TripAdvisor.</p>
            </div>
          ))}
        </div>

        {/* External Links */}
        <div className="text-center">
          <div className="inline-flex flex-wrap justify-center gap-6">
             <a href="#" className="flex items-center gap-2 px-8 py-3 bg-white rounded-full border border-stone-200 hover:border-gold hover:text-gold transition-all shadow-sm">
               Google Reviews <ExternalLink size={16} />
             </a>
             <a href="#" className="flex items-center gap-2 px-8 py-3 bg-white rounded-full border border-stone-200 hover:border-gold hover:text-gold transition-all shadow-sm">
               TripAdvisor <ExternalLink size={16} />
             </a>
             <a href="#" className="flex items-center gap-2 px-8 py-3 bg-white rounded-full border border-stone-200 hover:border-gold hover:text-gold transition-all shadow-sm">
               OpenTable <ExternalLink size={16} />
             </a>
          </div>
        </div>

        {/* Google Reviews Embed Placeholder */}
        <div className="mt-24 h-64 bg-stone-200/50 rounded-3xl border border-stone-300 flex items-center justify-center text-stone-400">
           <div className="text-center px-4">
             <Star className="mx-auto mb-4 opacity-50" size={32} />
             <p className="font-bold">Google Maps Reviews Widget Placeholder</p>
             <p className="text-xs mt-2">In a production site, the official Google Reviews API or widget would be injected here.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
