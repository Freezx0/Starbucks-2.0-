import React from 'react';
import Button from '../components/Button';
import { HERO_STATS } from '../constants';

const StarBadge = ({ text, className }: { text: string; className?: string }) => (
  <div className={`relative flex items-center justify-center w-36 h-36 ${className}`}>
    {/* Jagged Seal/Rosette Shape */}
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-brand-green fill-current drop-shadow-2xl animate-spin-slow" style={{ animationDuration: '30s' }}>
      <path d="M100,15 L110,35 L130,30 L135,50 L155,55 L150,75 L165,90 L155,110 L165,130 L145,140 L145,160 L125,160 L115,180 L95,170 L80,185 L70,165 L50,170 L45,150 L25,145 L30,125 L15,110 L25,90 L15,70 L35,60 L35,40 L55,40 L65,20 L85,30 L100,15 Z" transform="scale(0.9) translate(10,10)" />
      {/* Smoothed Version via curve simulation in spirit, using a high-point polygon for the jagged sticker look */}
      <path d="M100 0C106 0 110 5 115 8C121 11 127 10 131 15C136 20 139 26 145 29C151 32 158 35 161 41C165 47 165 54 169 60C173 65 180 69 181 76C182 83 180 90 181 97C182 104 187 110 185 117C184 124 179 129 176 135C173 142 171 149 166 154C161 160 154 163 148 168C142 173 137 179 130 182C123 185 116 185 109 188C102 190 95 187 88 188C81 189 75 184 68 183C61 181 55 176 49 173C43 169 38 164 34 159C29 154 25 148 22 142C19 136 14 131 13 124C11 117 14 110 14 103C13 96 9 90 10 83C11 76 16 70 19 64C22 58 26 53 31 48C35 43 41 39 46 35C52 31 57 26 63 24C70 21 76 17 83 16C90 14 94 0 100 0Z" />
    </svg>
    <span className="relative z-10 font-bold text-white text-3xl drop-shadow-md tracking-tighter transform -rotate-12">{text}</span>
  </div>
);

const CurvedLines = () => (
  <svg className="absolute top-1/2 right-0 -translate-y-1/2 w-full h-full pointer-events-none opacity-40" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
     <path d="M200 600C400 500 400 300 800 200" stroke="white" strokeWidth="1.5" />
     <path d="M150 600C350 500 350 300 750 200" stroke="white" strokeWidth="1.5" />
     <path d="M100 600C300 500 300 300 700 200" stroke="white" strokeWidth="1.5" />
  </svg>
);

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-32 pb-32 overflow-hidden bg-brand-dark">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-brand-dark via-brand-dark to-[#050505]" />
      <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-brand-green/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] bg-brand-green/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="space-y-8 animate-fade-in-up z-20">
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] tracking-tight">
            New Cafe <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white">by </span>
            <span className="text-brand-green">StarBucks</span>
          </h1>
          
          <p className="text-gray-400 text-lg max-w-md leading-relaxed font-light">
            Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount!
          </p>

          <div className="flex flex-wrap gap-5">
            <Button variant="primary" className="shadow-[0_10px_30px_rgba(29,185,84,0.3)] !px-10">
              Select a coffee
            </Button>
            <Button variant="outline" className="!border-white/20 hover:!bg-white/5 !px-10">
              More
            </Button>
          </div>

          <div className="flex gap-12 pt-12">
            {HERO_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="text-4xl font-bold text-white flex items-start leading-none mb-2">
                  {stat.value}
                  <span className="text-brand-green text-2xl ml-0.5 mt-1">+</span>
                </div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider max-w-[80px] leading-tight">
                  {stat.label.replace(' ', '\n')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end h-full">
            <CurvedLines />
            
            <div className="relative w-[350px] md:w-[450px] aspect-[3/4] z-10 animate-float">
                {/* 45% Badge */}
                <div className="absolute -top-6 -right-6 z-30">
                    <StarBadge text="45%" />
                </div>

                {/* Main Hero Image - Styled Card */}
                <div className="relative w-full h-full transform transition-transform hover:scale-105 duration-700 rounded-[60px] overflow-hidden border border-white/10 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop" 
                        alt="Coffee Art" 
                        className="w-full h-full object-cover"
                    />
                </div>
                
                {/* Abstract shape behind */}
                <div className="absolute -top-10 -left-10 w-full h-full border-2 border-brand-green/20 rounded-[60px] -z-10 rotate-3"></div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;