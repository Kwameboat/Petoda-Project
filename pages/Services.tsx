import React from 'react';
import { SERVICES } from '../constants';
import Button from '../components/Button';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          From looking good to eating well, we've curated a suite of professional services to support your daily lifestyle.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {SERVICES.map((service, index) => {
          // Define styling based on theme
          const isEven = index % 2 !== 0;
          let themeClasses = "";
          let bgClass = "bg-white";
          let textClass = "text-slate-900";
          let accentClass = "text-petoda-gold";

          switch(service.colorTheme) {
            case 'dark':
              bgClass = "bg-slate-900";
              textClass = "text-white";
              accentClass = "text-petoda-gold";
              themeClasses = "shadow-slate-200";
              break;
            case 'warm':
              bgClass = "bg-orange-600";
              textClass = "text-white";
              accentClass = "text-orange-200";
              themeClasses = "shadow-orange-200";
              break;
            case 'fresh':
              bgClass = "bg-cyan-600";
              textClass = "text-white";
              accentClass = "text-cyan-200";
              themeClasses = "shadow-cyan-200";
              break;
            case 'cream':
              bgClass = "bg-amber-100";
              textClass = "text-slate-900";
              accentClass = "text-amber-600";
              themeClasses = "shadow-amber-100";
              break;
          }

          return (
            <div key={service.id} id={service.id} className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video lg:aspect-square group">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute top-4 left-4 p-3 rounded-xl ${bgClass} shadow-lg z-10`}>
                    <service.icon size={32} className={service.colorTheme === 'cream' ? 'text-slate-900' : 'text-white'} />
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <h2 className={`text-3xl font-bold mb-6 text-slate-900`}>{service.title}</h2>
                <div className="space-y-4 mb-8">
                  {service.fullDescription.map((desc, i) => (
                    <p key={i} className="text-slate-600 text-lg leading-relaxed">
                      {desc}
                    </p>
                  ))}
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-8">
                  <h3 className="font-semibold text-slate-900 mb-4">What we offer:</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-slate-600 text-sm">
                        <Check size={16} className={`mr-2 ${service.colorTheme === 'dark' ? 'text-petoda-gold' : 'text-green-500'}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button to={`/booking?service=${service.id}`} variant="primary">
                  Book This Service
                </Button>
              </div>

            </div>
          );
        })}
      </div>

      <div className="mt-24 text-center">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Need a custom package?</h3>
        <p className="text-slate-600 mb-8">We offer special rates for bulk laundry, event catering, and group grooming sessions.</p>
        <Button to="/contact" variant="outline">Contact Us for a Quote</Button>
      </div>
    </div>
  );
};

export default Services;