import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  const handleNav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  return (
    <footer className="bg-petoda-dark text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Petoda Enterprise</h3>
            <p className="text-sm leading-relaxed mb-6">
              Your trusted partner for grooming, dining, cleaning, and refreshments. Bringing convenience and quality to your everyday life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors" onClick={(e) => e.preventDefault()}><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" onClick={(e) => e.preventDefault()}><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" onClick={(e) => e.preventDefault()}><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a 
                    href={`#${item.path}`} 
                    onClick={handleNav(item.path)}
                    className="text-sm hover:text-petoda-gold transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-petoda-gold shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-petoda-gold shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}>{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-petoda-gold shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm">
              {CONTACT_INFO.hours.map((hour, idx) => (
                <li key={idx} className="flex justify-between border-b border-slate-700 pb-2 last:border-0">
                  <span>{hour.split(':')[0]}</span>
                  <span className="text-white">{hour.split(':')[1]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Petoda Enterprise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;