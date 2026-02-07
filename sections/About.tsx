import React from 'react';
import { Play } from 'lucide-react';

const WeHaveBadge = ({ className }: { className?: string }) => (
  <div className={`absolute z-20 w-32 h-32 flex items-center justify-center ${className}`}>
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-brand-green fill-current animate-spin-slow" style={{ animationDuration: '15s' }}>
      <path d="M50 0L61 12L78 5L79 22L95 29L86 43L97 57L82 66L87 82L70 82L62 97L50 85L38 97L30 82L13 82L18 66L3 57L14 43L5 29L21 22L22 5L39 12L50 0Z" />
    </svg>
    <div className="relative z-10 text-center leading-none">
      <span className="block text-white font-bold text-sm">WE</span>
      <span className="block text-white font-bold text-xl">HAVE</span>
    </div>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Large Image */}
          <div className="w-full lg:w-5/12 relative">
             <div className="absolute -left-20 top-10 w-full h-full border border-white/5 rounded-3xl -z-10 transform -rotate-3"></div>
             {/* Main Image - Coffee Beans/Sack */}
             <div className="relative rounded-3xl overflow-hidden h-[600px] w-full group">
                <img 
                  src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1000&q=80" 
                  alt="Coffee Beans and Cup" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <WeHaveBadge className="-top-6 -right-6" />
             </div>
             {/* Green sidebar decoration */}
             <div className="absolute top-10 -left-10 w-20 h-3/4 bg-brand-green/20 -z-20 rounded-l-3xl"></div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-7/12 flex flex-col justify-center space-y-12 pl-0 lg:pl-10">
            <div>
              <h2 className="text-6xl md:text-7xl font-display font-bold leading-tight">
                We make <br />
                <span className="text-brand-green">delicious</span>
              </h2>
              <p className="text-gray-400 mt-8 text-lg leading-relaxed max-w-lg">
                Only in 2021 we have made more than 100,000 orders for you, your loved ones, all of you, and in 2022 we are ready to destroy the market
              </p>
            </div>

            {/* Bottom smaller image with button - Pouring Coffee */}
            <div className="relative w-full max-w-md ml-auto lg:ml-0 h-64 rounded-3xl overflow-hidden group cursor-pointer border border-white/10">
               <img 
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" 
                  alt="Barista Pouring" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
               
               <div className="absolute inset-0 flex items-center justify-center">
                  <button className="bg-brand-green hover:bg-brand-accent text-white px-8 py-3 rounded-full font-bold flex items-center gap-3 transition-all hover:scale-105 shadow-glow">
                    <Play fill="currentColor" className="w-5 h-5" />
                    Cooking Process
                  </button>
               </div>
            </div>
            
             {/* Curved Lines Decor */}
             <svg className="absolute bottom-0 right-0 w-full h-full pointer-events-none opacity-20 -z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 50 C 30 20, 70 80, 100 50" stroke="white" fill="none" vectorEffect="non-scaling-stroke"/>
               <path d="M0 60 C 30 30, 70 90, 100 60" stroke="white" fill="none" vectorEffect="non-scaling-stroke"/>
             </svg>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;