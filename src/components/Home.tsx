import Hero from './Hero';
import { motion } from 'motion/react';
import { SNACKS } from '../constants';
import { Snack } from '../types';
import { Plus, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function FeaturedSnackCard({ snack, onAddToCart }: { snack: Snack; onAddToCart: (snack: Snack) => void }) {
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
        <div className="absolute top-6 right-6 px-4 py-1.5 bg-red-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-xl">
          Featured
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-display font-black text-gray-900 leading-tight">{snack.name}</h3>
          <span className="text-red-600 font-black text-lg">₹{snack.price}</span>
        </div>
        
        <p className="text-gray-600 font-medium text-sm mb-8 line-clamp-2 leading-relaxed flex-grow">{snack.description}</p>
        
        <div className="flex justify-between items-center mt-auto">
          <div className="flex items-center gap-1.5 text-orange-400">
            <Star className="w-5 h-5 fill-current" />
            <span className="text-sm font-black text-gray-900">4.9</span>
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

export default function Home({ onAddToCart }: { onAddToCart: (snack: Snack) => void }) {
  const featuredSnacks = SNACKS.slice(0, 4);

  return (
    <div className="relative bg-[#fdfaf6]">
      <Hero />
      
      {/* Featured Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="text-center md:text-left">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-red-600 text-[10px] font-black uppercase tracking-[0.3em] mb-4 block"
              >
                Best Sellers
              </motion.span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-gray-900">Featured Snacks</h2>
            </div>
            <Link to="/menu" className="group flex items-center gap-2 text-gray-400 hover:text-red-600 transition-colors uppercase text-[10px] font-black tracking-[0.2em]">
              View Full Menu <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredSnacks.map(snack => (
              <FeaturedSnackCard key={snack.id} snack={snack} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-32 px-6 bg-white relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { title: 'Fresh Ingredients', desc: 'We source our ingredients daily from local markets to ensure the highest quality and freshness.' },
              { title: 'Authentic Taste', desc: 'Our recipes are passed down through generations, keeping the soul of Indian street food alive.' },
              { title: 'Fast Delivery', desc: 'Get your favorite snacks delivered hot and fresh to your doorstep in minutes, guaranteed.' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110">
                  <span className="text-red-600 font-display font-black text-2xl">0{idx + 1}</span>
                </div>
                <h3 className="text-2xl font-display font-black mb-4 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 font-medium leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
