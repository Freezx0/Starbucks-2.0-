import React from 'react';
import { FEATURES } from '../constants';

const WeHaveBadge = () => (
    <div className="absolute -top-12 -left-8 z-30 w-32 h-32 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-brand-green fill-current animate-spin-slow drop-shadow-xl" style={{ animationDuration: '30s' }}>
             <path d="M100 0C106 0 110 5 115 8C121 11 127 10 131 15C136 20 139 26 145 29C151 32 158 35 161 41C165 47 165 54 169 60C173 65 180 69 181 76C182 83 180 90 181 97C182 104 187 110 185 117C184 124 179 129 176 135C173 142 171 149 166 154C161 160 154 163 148 168C142 173 137 179 130 182C123 185 116 185 109 188C102 190 95 187 88 188C81 189 75 184 68 183C61 181 55 176 49 173C43 169 38 164 34 159C29 154 25 148 22 142C19 136 14 131 13 124C11 117 14 110 14 103C13 96 9 90 10 83C11 76 16 70 19 64C22 58 26 53 31 48C35 43 41 39 46 35C52 31 57 26 63 24C70 21 76 17 83 16C90 14 94 0 100 0Z" />
        </svg>
        <div className="relative z-10 text-center leading-none transform -rotate-12">
            <span className="block text-white font-bold text-sm">WE</span>
            <span className="block text-white font-bold text-xl">HAVE</span>
        </div>
    </div>
);

const Features: React.FC = () => {
  return (
    <section className="relative z-30 -mt-32 px-6 pb-20 pointer-events-none">
      <div className="container mx-auto">
        <div className="relative pointer-events-auto">
            
            {/* Main Single Card Container */}
            <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-brand-green/10 flex flex-col md:flex-row gap-8 relative overflow-visible">
                
                <WeHaveBadge />

                {FEATURES.map((feature, idx) => (
                    <div 
                        key={feature.id}
                        className="flex-1 flex flex-col items-center text-center group"
                    >
                        {/* Icon Circle */}
                        <div className="w-20 h-20 rounded-full mb-6 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300 relative overflow-hidden bg-brand-dark">
                            {/* Gradient Background for Icon */}
                            <div className={`absolute inset-0 opacity-80 ${
                                idx === 0 ? 'bg-gradient-to-br from-purple-500 to-blue-500' :
                                idx === 1 ? 'bg-gradient-to-br from-green-400 to-emerald-600' :
                                'bg-gradient-to-br from-yellow-400 to-orange-500'
                            }`} />
                            <div className="relative z-10">
                                {feature.icon}
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-brand-dark mb-3">{feature.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-[250px]">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;