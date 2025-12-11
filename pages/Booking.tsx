import React, { useState, useEffect } from 'react';
import { SERVICES } from '../constants';
import Button from '../components/Button';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState(() => {
    // Lazy init to capture query param on mount
    const hash = window.location.hash;
    let service = '';
    const qIdx = hash.indexOf('?');
    if (qIdx !== -1) {
      const params = new URLSearchParams(hash.slice(qIdx + 1));
      service = params.get('service') || '';
    }
    return {
        name: '',
        phone: '',
        email: '',
        service: service,
        date: '',
        time: '',
        notes: ''
    };
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
        const hash = window.location.hash;
        const qIdx = hash.indexOf('?');
        if (qIdx !== -1) {
            const params = new URLSearchParams(hash.slice(qIdx + 1));
            const s = params.get('service');
            if (s) {
                setFormData(prev => ({...prev, service: s}));
            }
        }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-lg text-center mx-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600 w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Booking Received!</h2>
          <p className="text-slate-600 mb-8">
            Thank you, {formData.name}. We have received your request for <strong>{SERVICES.find(s => s.id === formData.service)?.title || 'Service'}</strong> on {formData.date}. We will contact you shortly to confirm.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline">Book Another</Button>
          <div className="mt-4">
            <Button to="/" variant="white">Return Home</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Book a Service</h1>
          <p className="text-slate-600">Secure your spot for grooming, dining, or laundry services.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-petoda-dark via-petoda-gold to-petoda-dark"></div>
          
          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-8">
            
            {/* Personal Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">1. Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input 
                    required 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange}
                    type="text" 
                    className="w-full px-4 py-3 bg-gray-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-petoda-gold outline-none transition-all" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input 
                    required 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    type="tel" 
                    className="w-full px-4 py-3 bg-gray-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-petoda-gold outline-none transition-all" 
                    placeholder="024 123 4567" 
                  />
                </div>
              </div>
            </div>

            {/* Service Selection */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">2. Service Selection</h3>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Choose Service</label>
                <select 
                    required
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-petoda-gold outline-none transition-all"
                >
                  <option value="" disabled>Select a service type</option>
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date & Time */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">3. Preferred Schedule</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                  <div className="relative">
                    <input 
                        required
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        type="date" 
                        className="w-full px-4 py-3 pl-10 bg-gray-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-petoda-gold outline-none transition-all" 
                    />
                    <Calendar className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                  <div className="relative">
                    <input 
                        required
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        type="time" 
                        className="w-full px-4 py-3 pl-10 bg-gray-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-petoda-gold outline-none transition-all" 
                    />
                    <Clock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Additional Notes</label>
              <textarea 
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3} 
                className="w-full px-4 py-3 bg-gray-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-petoda-gold outline-none transition-all" 
                placeholder="Any special requests? (e.g., allergies, specific barber, urgent laundry)"
              ></textarea>
            </div>

            <Button type="submit" fullWidth variant="primary" className="text-lg">
              Confirm Booking
            </Button>
            
            <p className="text-xs text-center text-slate-500 mt-4">
              By booking, you agree to our terms of service. We will confirm your appointment via phone/SMS.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;