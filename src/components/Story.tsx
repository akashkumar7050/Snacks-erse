import { motion } from 'motion/react';

export default function Story() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-[#fdfaf6]">
      <div className="container mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl font-display font-black mb-8 text-gray-900">Our Story</h2>
          <p className="text-xl text-gray-600 leading-relaxed font-medium">
            From a small street corner in Mumbai to a digital snack universe. 
            We're on a mission to bring the authentic flavors of India to your doorstep.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-sm"
          >
            <h3 className="text-3xl font-display font-black mb-6 text-gray-900">The Beginning</h3>
            <p className="text-gray-600 leading-relaxed mb-6 font-medium">
              It all started with a simple Vada Pav. Our founder, a street food enthusiast, 
              realized that the true essence of Indian snacks was missing in the modern dining scene. 
              He wanted to create a place where tradition meets technology.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium">
              We spent months traveling across India, learning from the best street vendors, 
              perfecting the recipes that have been passed down through generations.
            </p>
          </motion.div>
          <motion.img 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop" 
            alt="Street Food" 
            className="rounded-[2.5rem] shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.img 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop" 
            alt="Cooking" 
            className="rounded-[2.5rem] shadow-2xl md:order-1 order-2"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-sm md:order-2 order-1"
          >
            <h3 className="text-3xl font-display font-black mb-6 text-gray-900">The Vision</h3>
            <p className="text-gray-600 leading-relaxed mb-6 font-medium">
              Today, SnackVerse is more than just a website. It's a community of food lovers 
              who appreciate the art of snacking. We use the latest technology to ensure 
              that every order is fresh, hot, and delivered with a smile.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium">
              Our vision is to become the global destination for authentic Indian snacks, 
              preserving the heritage while embracing the future.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-red-50 p-16 rounded-[3rem] text-center border border-red-100"
        >
          <h3 className="text-4xl font-display font-black mb-8 text-gray-900">Join the Universe</h3>
          <p className="text-gray-600 mb-12 max-w-xl mx-auto font-medium">
            Become a part of our journey. Order now and experience the SnackVerse magic.
          </p>
          <button className="px-12 py-4 bg-red-600 text-white font-black rounded-full hover:bg-red-700 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-red-600/20">
            Order Now
          </button>
        </motion.div>
      </div>
    </div>
  );
}
