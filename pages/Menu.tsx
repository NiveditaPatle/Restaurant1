
import React, { useState } from 'react';
import { Download, Info, Leaf, Waves } from 'lucide-react';
import { MENU_DATA } from '../constants';

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Appetizers', 'Main Course', 'Desserts', 'Beverages'];

  const filteredItems = activeCategory === 'All' 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeCategory);

  return (
    <div className="bg-stone-50 min-h-screen animate-in fade-in duration-700">
      {/* Menu Header */}
      <div className="bg-stone-900 text-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold serif mb-6">The Menu</h1>
          <p className="text-stone-400 max-w-2xl mx-auto mb-10">
            Inspired by the seasons and crafted with precision. Each category offers a balanced exploration of textures and flavors.
          </p>
          
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat 
                    ? 'bg-gold text-stone-950' 
                    : 'bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-stone-100 group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.isVeg && (
                    <div className="bg-green-100 text-green-700 px-2 py-1 rounded-md flex items-center gap-1 text-[10px] font-bold uppercase">
                      <Leaf size={12} /> Veg
                    </div>
                  )}
                  {item.isFeatured && (
                    <div className="bg-gold/90 text-stone-900 px-2 py-1 rounded-md flex items-center gap-1 text-[10px] font-bold uppercase">
                      Signature
                    </div>
                  )}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold serif">{item.name}</h3>
                  <span className="text-gold font-bold">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-stone-50 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">Category: {item.category}</span>
                  <div className="text-stone-300 hover:text-stone-600 transition-colors cursor-help">
                    <Info size={16} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PDF Download Placeholder */}
        <div className="mt-24 text-center">
          <div className="max-w-xl mx-auto p-10 bg-stone-100 rounded-3xl border-2 border-dashed border-stone-200">
             <Download size={40} className="mx-auto text-stone-400 mb-4" />
             <h4 className="text-xl font-bold mb-2 serif">Looking for a physical copy?</h4>
             <p className="text-stone-500 mb-6 text-sm">Download our full dinner menu with beverage pairings and allergen information in PDF format.</p>
             <button className="bg-stone-900 text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-stone-800 transition-all">
               Download PDF Menu
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
