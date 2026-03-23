import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Plus, ShoppingCart, Star, Search } from 'lucide-react';
import { SNACKS } from '../constants';
import { Snack } from '../types';

function SnackCard({ snack, onAddToCart }: { snack: Snack; onAddToCart: (snack: Snack) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[2rem] overflow-hidden group flex flex-col h-full border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={snack.image} 
          alt={snack.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-display font-black text-gray-900 leading-tight">{snack.name}</h3>
          <span className="text-red-600 font-black text-lg">₹{snack.price}</span>
        </div>
        <p className="text-gray-600 font-medium text-sm line-clamp-2 mb-8 leading-relaxed flex-grow">{snack.description}</p>
        
        <div className="flex justify-between items-center mt-auto">
          <div className="flex items-center gap-1.5 text-orange-400">
            <Star className="w-5 h-5 fill-current" />
            <span className="text-sm font-black text-gray-900">4.8</span>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAddToCart(snack);
            }}
            className="px-8 py-3 bg-red-600 text-white rounded-full text-xs font-black tracking-widest uppercase hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Menu({ onAddToCart }: { onAddToCart: (snack: Snack) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(SNACKS.map(s => s.category))];

  const filteredSnacks = SNACKS.filter(snack => {
    const matchesSearch = snack.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || snack.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-[#fdfaf6]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 text-gray-900">Our Menu</h2>
            <p className="text-gray-500 max-w-md">Discover our curated collection of authentic snacks, made with love and tradition.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search snacks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-6 py-3 bg-white border border-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all text-sm shadow-sm"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar w-full md:w-auto">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredSnacks.map(snack => (
            <SnackCard key={snack.id} snack={snack} onAddToCart={onAddToCart} />
          ))}
        </div>

        {filteredSnacks.length === 0 && (
          <div className="text-center py-40">
            <p className="text-gray-400 text-lg font-display">No snacks found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
