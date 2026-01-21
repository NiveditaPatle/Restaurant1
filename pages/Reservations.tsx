
import React, { useState } from 'react';
import { Calendar, Users, Clock, User, Phone, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { WHATSAPP_NUMBER, RESTAURANT_NAME } from '../constants';
import { ReservationDetails } from '../types';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState<ReservationDetails>({
    date: '',
    time: '',
    guests: 2,
    name: '',
    phone: '',
    specialRequest: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Table Reservation Request - ${RESTAURANT_NAME}*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Guests:* ${formData.guests}\n` +
      `*Date:* ${formData.date}\n` +
      `*Time:* ${formData.time}\n` +
      (formData.specialRequest ? `*Special Request:* ${formData.specialRequest}\n` : '') +
      `\nPlease confirm if a table is available.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="bg-stone-50 min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Reservation Info */}
          <div className="lg:w-1/2">
            <span className="text-gold font-bold uppercase text-sm tracking-widest mb-4 block">Secure your table</span>
            <h1 className="text-5xl font-bold serif mb-8">Reservations</h1>
            <p className="text-stone-600 text-lg leading-relaxed mb-10">
              For parties larger than 8 guests, please contact us directly via WhatsApp or call us to ensure we can accommodate your requirements.
            </p>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-stone-200 flex items-center justify-center text-gold flex-shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Instant Confirmation</h3>
                  <p className="text-stone-500 text-sm">Once you send the request, our maître d' will confirm your booking immediately via WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-stone-200 flex items-center justify-center text-gold flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Grace Period</h3>
                  <p className="text-stone-500 text-sm">We hold tables for 15 minutes past the reservation time. Please notify us of any delays.</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-stone-900 rounded-3xl text-white">
              <h4 className="font-bold mb-4 flex items-center gap-2"><Clock size={18} className="text-gold" /> Peak Hours Note</h4>
              <p className="text-stone-400 text-sm mb-0">We highly recommend booking at least 48 hours in advance for Friday and Saturday evenings to guarantee your preferred timing.</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:w-1/2">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-stone-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                      <Calendar size={16} /> Date
                    </label>
                    <input 
                      type="date" 
                      name="date"
                      required
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                      <Clock size={16} /> Time
                    </label>
                    <select 
                      name="time"
                      required
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                      value={formData.time}
                      onChange={handleChange}
                    >
                      <option value="">Select Time</option>
                      {['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                      <Users size={16} /> Guests
                    </label>
                    <select 
                      name="guests"
                      required
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                      value={formData.guests}
                      onChange={handleChange}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                      <User size={16} /> Name
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="Your full name"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                    <Phone size={16} /> Phone Number
                  </label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    placeholder="+1 (234) 567-890"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                    <MessageSquare size={16} /> Special Requests (Optional)
                  </label>
                  <textarea 
                    name="specialRequest"
                    rows={3}
                    placeholder="Allergies, birthday surprise, window seat..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                    value={formData.specialRequest}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gold text-stone-900 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold/90 transition-all text-lg shadow-lg"
                >
                  Confirm on WhatsApp <ArrowRight size={20} />
                </button>
                <p className="text-center text-stone-400 text-xs mt-4">
                  By clicking confirm, you will be redirected to WhatsApp to send your booking details.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
