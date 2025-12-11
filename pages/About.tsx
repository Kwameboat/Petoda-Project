import React from 'react';
import { CEO_MESSAGE } from '../constants';
import Button from '../components/Button';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Simplifying Life, <br/><span className="text-petoda-gold">Elevating Standards</span></h1>
          <p className="text-lg text-slate-600">
            Petoda Enterprise is a modern Ghanaian multiservice brand created to bring convenience, hygiene, and quality to your doorstep.
          </p>
        </div>

        {/* Brand Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-96">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop" 
              alt="Petoda Team" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Who We Are</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              In the hustle and bustle of Accra, finding reliable services can be a challenge. We saw the need for a sanctuary—a place where you can get a fresh haircut, enjoy a hot meal, and get your laundry sorted, all without moving your car.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Petoda Enterprise was born out of this desire for efficiency. We are not just a business; we are a lifestyle partner. Whether it's our meticulous barbers, our passionate chefs, or our diligent cleaning crew, every member of the Petoda family is committed to excellence.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                <h3 className="font-bold text-petoda-gold mb-1">Our Mission</h3>
                <p className="text-sm text-slate-600">To provide high-quality, accessible lifestyle services that save time and enhance well-being.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-1">Our Vision</h3>
                <p className="text-sm text-slate-600">To become the leading multiservice convenience brand in Ghana.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CEO Message */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center md:text-left relative overflow-hidden">
           {/* Decorative background element */}
           <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-petoda-gold rounded-full opacity-10 blur-3xl"></div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
             <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-petoda-gold shrink-0">
               {/* Placeholder for CEO Image */}
               <img src="https://ui-avatars.com/api/?name=Joseph+Boateng&background=d97706&color=fff&size=200" alt="Joseph Agyenim Boateng" className="w-full h-full object-cover" />
             </div>
             <div>
               <h3 className="text-white text-2xl font-bold mb-2">A Message from the CEO</h3>
               <p className="text-petoda-gold font-medium mb-4">Joseph Agyenim Boateng</p>
               <div className="text-slate-300 italic text-lg leading-relaxed space-y-4 whitespace-pre-line">
                 {CEO_MESSAGE}
               </div>
             </div>
           </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to experience Petoda?</h2>
          <Button to="/contact">Get in Touch</Button>
        </div>

      </div>
    </div>
  );
};

export default About;