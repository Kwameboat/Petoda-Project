import React, { useState, useEffect } from 'react';
import { SERVICES, GALLERY_IMAGES, TESTIMONIALS } from '../constants';
import Button from '../components/Button';
import { ArrowRight, Star, CheckCircle } from 'lucide-react';

const Typewriter = () => {
  const words = ["Everyday Excellence", "Premium Grooming", "Authentic Eatery", "Expert Laundry", "Refreshing Smoothies"];
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    
    let speed = 150;
    if (isDeleting) speed = 75;
    if (!isDeleting && text === currentWord) speed = 2000; // Pause at end of word
    if (isDeleting && text === '') speed = 300; // Pause before typing next word

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else {
        setText(currentWord.substring(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <span className="text-petoda-gold inline-flex items-center align-bottom">
      <span>{text}</span>
      <span className="w-1 h-8 md:h-14 bg-petoda-gold ml-1 animate-pulse"></span>
    </span>
  );
};

const Home: React.FC = () => {
  const handleNav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section with Stock Image Background */}
      {/* h-[100dvh] ensures it covers the full visible screen on mobile browsers too */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        {/* Image Background */}
        <div className="absolute inset-0 z-0">
           {/* Dark overlay - reduced opacity slightly to show more image */}
           <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
           <img 
             src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1920&auto=format&fit=crop" 
             alt="Petoda Enterprise Barbering Salon" 
             className="w-full h-full object-cover"
           />
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-md min-h-[160px] md:min-h-[140px] flex flex-col justify-center">
            <span>Convenience, Quality &</span>
            <div className="mt-2">
              <Typewriter />
            </div>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto drop-shadow-sm font-medium">
            Experience the best of Ghanaian hospitality. From sharp haircuts and delicious meals to professional laundry and refreshing smoothies — Petoda has it all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/booking" variant="primary" className="text-lg px-8 shadow-lg">
              Book a Service
            </Button>
            <Button to="/services" variant="white" className="text-lg px-8 shadow-lg">
              Explore Services
            </Button>
          </div>
        </div>
      </section>

      {/* Services Overview Cards */}
      <section className="py-20 bg-white -mt-20 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-xl p-6 hover:-translate-y-2 transition-transform duration-300 border-b-4 border-petoda-gold flex flex-col items-start">
                <div className="p-3 bg-gray-50 rounded-lg mb-4 text-petoda-gold">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow text-sm">{service.shortDescription}</p>
                <a 
                  href="#/services" 
                  onClick={handleNav('/services')}
                  className="text-petoda-gold font-semibold text-sm flex items-center hover:text-amber-700 cursor-pointer"
                >
                  Learn More <ArrowRight size={16} className="ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-petoda-gold font-semibold tracking-wider uppercase">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">The Petoda Standard</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-6">
                <CheckCircle className="text-petoda-gold w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-2">Unmatched Hygiene</h4>
              <p className="text-slate-600">We prioritize cleanliness in our salon, kitchen, and laundry operations. Your safety is our business.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-6">
                <CheckCircle className="text-petoda-gold w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-2">Professional Care</h4>
              <p className="text-slate-600">Our staff are trained professionals dedicated to delivering warm, efficient, and expert service.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-6">
                <CheckCircle className="text-petoda-gold w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-2">All-in-One Convenience</h4>
              <p className="text-slate-600">Save time by accessing multiple essential services in one trusted location. Simplify your life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Our Gallery</h2>
              <p className="text-slate-600 mt-2">A glimpse into the Petoda experience.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((img, index) => (
              <div key={img.id} className={`rounded-lg overflow-hidden h-48 md:h-64 relative group ${index === 0 ? 'col-span-2 md:col-span-1 md:row-span-2 md:h-full' : ''}`}>
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium bg-petoda-gold px-4 py-1 rounded-full text-sm">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-petoda-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-800 p-8 rounded-2xl relative">
                <div className="flex text-petoda-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} className={i < t.rating ? "" : "text-slate-600"} />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6">"{t.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center text-lg font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h5 className="font-bold text-white">{t.name}</h5>
                    <span className="text-xs text-slate-400 uppercase tracking-wide">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;