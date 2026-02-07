import React from 'react';
import { ArrowUp, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6 mb-20">
          
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-3xl font-display font-bold text-brand-green">
              StarBucks
            </h2>
          </div>

          <div className="flex flex-col gap-4">
             <h4 className="text-gray-500 mb-2 font-medium">Main</h4>
             <a href="#hero" className="text-white/80 hover:text-brand-green transition-colors text-sm">Buy</a>
             <a href="#products" className="text-white/80 hover:text-brand-green transition-colors text-sm">More</a>
          </div>

          <div className="flex flex-col gap-4">
             <h4 className="text-gray-500 mb-2 font-medium">We make</h4>
             <a href="#about" className="text-white/80 hover:text-brand-green transition-colors text-sm">Process</a>
          </div>

          <div className="flex flex-col gap-4">
             <h4 className="text-gray-500 mb-2 font-medium">Products</h4>
             <a href="#products" className="text-white/80 hover:text-brand-green transition-colors text-sm">Cappuccino</a>
             <a href="#products" className="text-white/80 hover:text-brand-green transition-colors text-sm">Fast</a>
             <a href="#products" className="text-white/80 hover:text-brand-green transition-colors text-sm">Fast</a>
          </div>

          <div className="flex flex-col gap-4">
             <h4 className="text-gray-500 mb-2 font-medium">Events</h4>
             <a href="#events" className="text-white/80 hover:text-brand-green transition-colors text-sm">Drinks</a>
             <a href="#events" className="text-white/80 hover:text-brand-green transition-colors text-sm">Eat</a>
          </div>
          
           <div className="flex flex-col gap-4">
             <h4 className="text-gray-500 mb-2 font-medium">Contacts</h4>
             <a href="#contact" className="text-white/80 hover:text-brand-green transition-colors text-sm">Instagram</a>
             <a href="#contact" className="text-white/80 hover:text-brand-green transition-colors text-sm">Number</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
             <div className="text-brand-green font-bold text-xl mb-6 md:mb-0">
                 +7-999-999-99-99
             </div>

             <div className="flex items-center gap-6">
                 <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-colors cursor-pointer border border-brand-green/20">
                    <Instagram className="w-6 h-6" />
                 </div>
                 
                 <button 
                    onClick={scrollToTop}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-dark transition-colors group"
                    aria-label="Scroll to top"
                  >
                    <ArrowUp className="w-5 h-5 text-brand-green group-hover:text-brand-dark" />
                 </button>
             </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;