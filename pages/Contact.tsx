
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Send, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("In this frontend demo, your message isn't actually sent. For real inquiries, please use the WhatsApp button.");
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-stone-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold serif mb-6">Contact Us</h1>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Whether you're planning a corporate event or have a dietary inquiry, our team is ready to assist you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold serif mb-10">Get in Touch</h2>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-stone-50 rounded-2xl flex items-center justify-center text-gold border border-stone-100">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-stone-500 leading-relaxed">
                    123 Culinary Ave, Gastronomy District<br />
                    Fine City, FC 56789, USA
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-stone-50 rounded-2xl flex items-center justify-center text-gold border border-stone-100">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-stone-500 mb-1">+1 (234) 567-890</p>
                  <p className="text-stone-400 text-xs italic">Available 11 AM - 11 PM</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-stone-50 rounded-2xl flex items-center justify-center text-gold border border-stone-100">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Us</h4>
                  <p className="text-stone-500 mb-1">hello@lumieredining.com</p>
                  <p className="text-stone-500">events@lumieredining.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h4 className="font-bold mb-6">Follow Our Story</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            <div className="mt-16 p-8 bg-green-50 rounded-3xl border border-green-100 flex items-center gap-6">
               <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center">
                 <MessageCircle size={32} />
               </div>
               <div>
                 <h4 className="font-bold text-green-900 mb-1 text-lg">Prefer WhatsApp?</h4>
                 <p className="text-green-700 text-sm mb-3">Instant responses for booking, ordering or general help.</p>
                 <a 
                   href={`https://wa.me/${WHATSAPP_NUMBER}`}
                   className="text-green-800 font-bold underline underline-offset-4 decoration-2"
                 >
                   Chat with our Concierge
                 </a>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-stone-50 p-10 md:p-14 rounded-3xl border border-stone-200">
             <h2 className="text-3xl font-bold serif mb-8">Direct Message</h2>
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-widest">Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      className="w-full bg-white border border-stone-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-widest">Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="Email Address"
                      className="w-full bg-white border border-stone-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-widest">Subject</label>
                  <select 
                    className="w-full bg-white border border-stone-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all"
                  >
                    <option>General Inquiry</option>
                    <option>Private Events & Hosting</option>
                    <option>Press & Media</option>
                    <option>Careers</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-widest">Message</label>
                  <textarea 
                    rows={5}
                    required
                    placeholder="How can we help you today?"
                    className="w-full bg-white border border-stone-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-stone-900 text-white py-5 rounded-xl font-bold text-lg hover:bg-stone-800 transition-all flex items-center justify-center gap-2 shadow-xl"
                >
                  Send Message <Send size={20} />
                </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
