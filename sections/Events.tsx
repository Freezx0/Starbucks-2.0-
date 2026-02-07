import React from 'react';

const EVENTS_DATA = [
  { 
      id: 1, 
      title: 'TWO COFFEE FOR 1 PRICE', 
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80', // Latte Art
  },
  { 
      id: 2, 
      title: 'KITCHEN TOUR', 
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80', // Aesthetic Coffee Shop Kitchen/Bar
  },
  { 
      id: 3, 
      title: 'FREE COFFEE FOR 3 COFFEE', 
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80', // Social coffee vibe
  },
  { 
      id: 4, 
      title: 'OUR INSTAGRAM', 
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80', // Aesthetic Cafe
  },
  { 
      id: 5, 
      title: 'WHERE ARE YOU CHOOSE US?', 
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80', // Beans/Hands
  }
];

const Events: React.FC = () => {
  return (
    <section id="events" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Decorative Lines Top Left */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 z-0">
         <svg className="w-[800px] h-[400px]" viewBox="0 0 800 400" fill="none">
             <path d="M-100 50 C 100 50, 300 150, 400 200" stroke="white" strokeWidth="1" />
             <path d="M-100 100 C 100 100, 300 200, 400 250" stroke="white" strokeWidth="1" />
             <path d="M-100 150 C 100 150, 300 250, 400 300" stroke="white" strokeWidth="1" />
         </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div className="max-w-md hidden md:block">
                 <p className="text-gray-400 text-sm leading-relaxed">
                   Only in 2021 we have made more than 100,000 orders for you, your loved ones, all of you, and in 2022 we are ready to destroy the market
                 </p>
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-bold md:text-right leading-none">
                Our New <br />
                <span className="text-brand-green">Events</span>
            </h2>
         </div>

         {/* 6 Column Grid for perfectly sizing 5 items (2 on top, 3 on bottom) */}
         <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {EVENTS_DATA.map((event, idx) => {
                const isTopRow = idx < 2;
                // Top row items span 3 cols (50%), Bottom row items span 2 cols (33%)
                const colSpanClass = isTopRow ? 'md:col-span-3' : 'md:col-span-2';
                
                return (
                    <div 
                        key={event.id}
                        className={`relative rounded-[30px] overflow-hidden group cursor-pointer border border-white/5 ${colSpanClass} h-[300px] md:h-[350px]`}
                    >
                        <img 
                            src={event.image} 
                            alt={event.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                        
                        <div className="absolute bottom-0 left-0 p-8 w-full z-10 flex flex-col items-start gap-4">
                            <h3 className="text-2xl font-bold text-white uppercase leading-tight max-w-[90%] drop-shadow-lg font-display">
                                {event.title}
                            </h3>
                            <button className="bg-brand-green text-white px-8 py-2.5 rounded-full font-semibold hover:bg-brand-accent transition-colors shadow-glow backdrop-blur-sm bg-opacity-90 text-sm">
                                More
                            </button>
                        </div>
                    </div>
                );
            })}
         </div>
      </div>
    </section>
  );
};

export default Events;