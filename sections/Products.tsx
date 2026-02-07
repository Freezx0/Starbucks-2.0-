import React from 'react';
import { PRODUCTS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
            <h2 className="text-5xl md:text-6xl font-display font-bold leading-tight">
              New Our <br />
              <span className="text-brand-green">Products</span>
            </h2>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed mb-2">
              Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount! Starbucks coffee and don't forget about the discount!
            </p>
        </div>

        <div className="relative">
          <div className="flex gap-8 overflow-x-auto pb-12 snap-x hide-scrollbar">
            {PRODUCTS.map((product) => (
              <div 
                key={product.id} 
                className="min-w-[280px] md:min-w-[320px] bg-[#121212] border border-white/5 rounded-[40px] p-8 group hover:border-brand-green transition-colors duration-300 relative snap-center flex flex-col"
              >
                {/* Image Area - Circular Mask */}
                <div className="relative h-60 w-full mb-8 flex items-center justify-center">
                   {/* Glow behind */}
                   <div className="absolute w-48 h-48 bg-brand-green/20 rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
                   
                   {/* Circular Image Container */}
                   <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-[#1a1a1a] shadow-2xl group-hover:border-brand-green/30 transition-colors duration-300">
                     <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                     />
                   </div>
                </div>

                <div className="text-center space-y-2 mb-8">
                  <h3 className="text-3xl font-display font-medium text-white">{product.name}</h3>
                  <p className="text-gray-400 text-sm font-light">Our cafe will serve you quickly</p>
                </div>

                <div className="mt-auto flex items-center justify-center gap-4 px-2 mb-6">
                    <span className="text-3xl font-display text-white">{product.price.toString().replace('.', ',')}$</span>
                    <span className="text-sm text-gray-500 mt-2">{product.volume}</span>
                </div>
                
                <button className="w-full bg-brand-green text-white font-bold py-4 rounded-full hover:bg-brand-accent transition-colors shadow-lg shadow-brand-green/20 text-sm tracking-wide">
                    Buy Product
                </button>
              </div>
            ))}
            
            {/* Arrow Button */}
            <div className="min-w-[100px] flex items-center justify-center">
                 <button className="w-20 h-20 rounded-[30px] border border-brand-green/30 text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition-all group">
                    <ArrowRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                 </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;