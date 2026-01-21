
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin, MessageCircle } from 'lucide-react';
import { MENU_DATA, REVIEWS_DATA, WHATSAPP_NUMBER } from '../constants';

const Home: React.FC = () => {
  const featuredItems = MENU_DATA.filter(item => item.isFeatured);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover scale-105"
            alt="Lumiere Dining Hero"
          />
          <div className="absolute inset-0 bg-stone-950/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <span className="text-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Welcome to Excellence</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight max-w-3xl serif">
            Savor the Art of <span className="text-gold italic">Modern Gastronomy</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl mb-10 max-w-2xl">
            Where every ingredient is curated for excellence and every plate is a masterpiece of flavor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
            <Link 
              to="/reservations" 
              className="bg-gold text-stone-950 px-8 py-4 rounded-full font-bold text-lg hover:bg-gold/90 transition-all flex items-center justify-center gap-2"
            >
              Book on WhatsApp <ArrowRight size={20} />
            </Link>
            <Link 
              to="/menu" 
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold serif mb-4">Chef's Signature Selection</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">Discover our most celebrated dishes, crafted with rare ingredients and unparalleled culinary precision.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map(item => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-4">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1 serif">{item.name}</h3>
                <p className="text-stone-500 text-sm line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center gap-2 text-gold font-bold hover:gap-4 transition-all">
              View Full Menu <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000" 
                  alt="Interior"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-2xl -z-0 hidden md:block opacity-20"></div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-gold font-semibold uppercase text-sm tracking-widest mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold serif mb-6">A Journey Through Taste and Time</h2>
              <p className="text-stone-600 mb-8 leading-relaxed text-lg">
                Founded in 2012, Lumière Dining was born from a desire to redefine luxury dining. We believe that true gourmet experiences shouldn't just be about the food, but about the atmosphere, the connection, and the memories created at the table.
              </p>
              <Link to="/about" className="bg-stone-900 text-white px-8 py-4 rounded-full inline-flex items-center gap-2 hover:bg-stone-800 transition-all font-semibold">
                Read Our Full Story <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Offers & Events */}
      <section className="py-24 bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-900 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-10 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <Star size={100} className="text-gold" />
             </div>
             <div className="md:w-2/3 relative z-10">
               <span className="bg-gold text-stone-900 px-3 py-1 rounded-full text-xs font-bold uppercase mb-4 inline-block">Seasonal Special</span>
               <h2 className="text-3xl md:text-4xl font-bold serif mb-4">Complimentary Champagne for Sunday Brunch</h2>
               <p className="text-stone-400 mb-8 max-w-xl">Join us every Sunday from 11:00 AM to 3:00 PM for a curated brunch menu and a complimentary glass of vintage champagne.</p>
               <Link to="/reservations" className="text-gold font-bold flex items-center gap-2 hover:gap-4 transition-all underline underline-offset-8">
                 Reserve your table now <ArrowRight size={18} />
               </Link>
             </div>
             <div className="md:w-1/3 flex justify-center">
               <div className="text-center">
                 <div className="text-6xl font-bold text-gold serif mb-2">Every</div>
                 <div className="text-2xl uppercase tracking-[0.2em] font-light">Sunday</div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold serif mb-4">Voices of Our Guests</h2>
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#C5A059" color="#C5A059" />)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS_DATA.map(review => (
              <div key={review.id} className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100">
                <p className="text-stone-600 italic mb-8 text-lg">"{review.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} className="w-14 h-14 rounded-full object-cover" alt={review.author} />
                  <div>
                    <h4 className="font-bold">{review.author}</h4>
                    <span className="text-xs text-stone-400 uppercase tracking-widest">{review.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/reviews" className="inline-flex items-center gap-2 text-stone-600 font-semibold hover:text-gold transition-colors">
              Read More Reviews <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold serif mb-8">Visit Our Sanctuary</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center text-gold">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Location</h4>
                    <p className="text-stone-500">123 Culinary Ave, Gastronomy District<br />Fine City, FC 56789</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center text-gold">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Business Hours</h4>
                    <p className="text-stone-500">Mon - Fri: 5 PM - 10 PM<br />Sat - Sun: 12 PM - 11 PM</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center text-gold">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Instant Support</h4>
                    <p className="text-stone-500 mb-3">Questions? Reach out to us via WhatsApp for a quick response.</p>
                    <a 
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      className="text-gold font-bold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Chat with us <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[400px] bg-stone-100 rounded-3xl overflow-hidden relative border border-stone-200 shadow-inner">
               <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-400 p-8 text-center">
                 <MapPin size={48} className="mb-4 opacity-50" />
                 <p className="font-medium text-lg text-stone-600 mb-2">Google Maps Embed Placeholder</p>
                 <p className="text-sm">In a production environment, your Google Maps interactive element would be rendered here.</p>
                 <button className="mt-6 bg-stone-200 text-stone-800 px-6 py-2 rounded-full text-sm font-bold">Open in Google Maps</button>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
