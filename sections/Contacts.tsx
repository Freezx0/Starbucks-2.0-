import React from 'react';
import { Instagram, Phone } from 'lucide-react';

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

const Contacts: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
       {/* Background Lines */}
       <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
             <path d="M0,500 C200,400 300,600 500,500 C700,400 800,500 1000,400" stroke="white" strokeWidth="1" fill="none" />
             <path d="M0,520 C200,420 300,620 500,520 C700,420 800,520 1000,420" stroke="white" strokeWidth="1" fill="none" />
             <path d="M0,540 C200,440 300,640 500,540 C700,440 800,540 1000,440" stroke="white" strokeWidth="1" fill="none" />
          </svg>
       </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        <div className="space-y-10 order-2 lg:order-1">
          <h2 className="text-6xl md:text-7xl font-display font-bold leading-tight">
            Our <br />
            <span className="text-brand-green">Contacts</span>
          </h2>
          
          <p className="text-gray-400 text-lg max-w-md">
            Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount!
          </p>
          
          <div className="space-y-8">
             {/* Instagram */}
            <div className="flex items-center gap-6 group cursor-pointer">
               <div className="w-14 h-14 rounded-full border border-brand-green flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
                 <Instagram className="w-7 h-7" />
               </div>
               <span className="text-2xl text-white font-medium">@supercoffee</span>
            </div>

            {/* Phone */}
             <div className="flex items-center gap-6 group cursor-pointer">
               <div className="w-14 h-14 rounded-full border border-brand-green flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
                 <Phone className="w-7 h-7" />
               </div>
               <div className="px-6 py-2 border-2 border-[#e64a19] rounded text-white text-2xl font-bold tracking-wider">
                  +7-999-999-99-99
               </div>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
             <div className="relative w-full max-w-[400px] aspect-[4/5] animate-float">
                {/* Green Box Backdrop */}
                <div className="absolute top-12 -left-12 w-full h-full bg-[#1a4d2e] rounded-sm -z-10"></div>
                
                {/* Main Image */}
                <div className="w-full h-full overflow-hidden relative shadow-2xl">
                    <img 
                        src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop" 
                        alt="Coffee Shop Vibe" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <WeHaveBadge className="-top-10 -left-10" />
                </div>
             </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;