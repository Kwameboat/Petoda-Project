import React from 'react';
import { CONTACT_INFO } from '../constants';
import Button from '../components/Button';
import { Phone, MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  const mapLink = "https://maps.app.goo.gl/sKEL8EK34LKPU7tn6";

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-600">Have questions about our services? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-amber-50 text-petoda-gold rounded-full mr-4">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Phone</h3>
                  <p className="text-slate-500 text-sm">Call us directly</p>
                </div>
              </div>
              <p className="text-lg font-medium text-slate-800">{CONTACT_INFO.phone}</p>
              <div className="mt-4">
                <Button 
                    onClick={() => window.open(`https://wa.me/${CONTACT_INFO.whatsapp}`, '_blank')}
                    variant="outline" 
                    fullWidth 
                    className="flex items-center justify-center"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-full mr-4">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Location</h3>
                  <p className="text-slate-500 text-sm">Visit us today</p>
                </div>
              </div>
              <p className="text-slate-800">{CONTACT_INFO.address}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-full mr-4">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Opening Hours</h3>
                  <p className="text-slate-500 text-sm">When we are open</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {CONTACT_INFO.hours.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map & Form Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Map Placeholder */}
            <div className="bg-slate-200 rounded-xl overflow-hidden h-64 md:h-80 relative flex items-center justify-center group">
              <iframe 
                width="100%" 
                height="100%" 
                title="Petoda Location"
                className="absolute inset-0 border-0 filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                loading="lazy" 
                allowFullScreen
                src={`https://maps.google.com/maps?q=${encodeURIComponent("Awoshie Last Stop Adjacent to Odogonnor SHS")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}>
              </iframe>
              <div className="absolute bottom-4 right-4 z-10">
                <a 
                  href={mapLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center bg-white/95 backdrop-blur shadow-lg px-4 py-2 rounded-lg text-sm font-semibold text-blue-600 hover:text-blue-700 hover:bg-white transition-all"
                >
                  <MapPin size={16} className="mr-2" />
                  Get Directions
                  <ExternalLink size={14} className="ml-2" />
                </a>
              </div>
            </div>

            {/* Simple Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-petoda-gold focus:border-transparent outline-none transition-all" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input type="tel" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-petoda-gold focus:border-transparent outline-none transition-all" placeholder="Your Phone Number" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-petoda-gold focus:border-transparent outline-none transition-all" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-petoda-gold focus:border-transparent outline-none transition-all" placeholder="How can we help you?"></textarea>
                </div>
                <Button type="submit" variant="primary" fullWidth>Send Message</Button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;