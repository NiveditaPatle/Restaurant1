
import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-white min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold serif mb-6">Visual Journey</h1>
          <p className="text-stone-500 max-w-2xl mx-auto italic">
            "A glimpse into our kitchen, our cellar, and our soul."
          </p>
        </div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_IMAGES.map((img, idx) => (
            <div 
              key={idx} 
              className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-square"
              onClick={() => setSelectedImage(img)}
            >
              <img 
                src={img} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                  <Maximize2 size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-[100] bg-stone-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300">
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 text-white hover:text-gold transition-colors z-[110]"
            >
              <X size={40} />
            </button>
            <img 
              src={selectedImage} 
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl animate-in zoom-in-95 duration-300" 
              alt="Fullscreen view"
            />
          </div>
        )}

        <div className="mt-20 py-20 border-t border-stone-100 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold serif mb-4">Capturing the Moment</h2>
            <p className="text-stone-500 leading-relaxed">
              We host regular events, wine tastings, and seasonal celebrations. Follow us on Instagram to see our latest creations and behind-the-scenes moments from the Lumière kitchen.
            </p>
          </div>
          <div className="flex gap-4">
             <div className="w-24 h-24 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-300">
               <span className="text-xs uppercase font-bold tracking-widest text-center">Event Highlights</span>
             </div>
             <div className="w-24 h-24 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-300">
               <span className="text-xs uppercase font-bold tracking-widest text-center">Chef Table</span>
             </div>
             <div className="w-24 h-24 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-300">
               <span className="text-xs uppercase font-bold tracking-widest text-center">Mixology</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
