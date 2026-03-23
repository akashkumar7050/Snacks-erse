import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    brand: {
      tagline: "Delivering happiness in every bite",
      desc: "Experience the authentic taste of Indian street food with a modern twist. From Mumbai's Vada Pav to Bihar's Litti Chokha."
    },
    quickLinks: [
      { name: 'Home', path: '/' },
      { name: 'Menu', path: '/menu' },
      { name: 'Our Story', path: '/story' },
      { name: 'Reviews', path: '/reviews' },
    ],
    contact: [
      { icon: MapPin, text: "123 Snack Street, Foodie City, IN" },
      { icon: Phone, text: "+91 98765 43210" },
      { icon: Mail, text: "hello@snackverse.com" },
    ],
    socials: [
      { icon: Instagram, href: "#", name: "Instagram" },
      { icon: Facebook, href: "#", name: "Facebook" },
      { icon: Twitter, href: "#", name: "Twitter" },
    ]
  };

  return (
    <footer className="relative pt-32 pb-10 px-6 overflow-hidden bg-white border-t border-gray-100">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/20 to-transparent" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/5 rounded-full" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 rounded-full" />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Link to="/" className="text-2xl font-display font-black tracking-tighter text-gray-900 flex items-center gap-2">
              <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-[10px] text-white">S</span>
              SNACK<span className="text-red-600">VERSE</span>
            </Link>
            <p className="text-red-600 font-black italic text-sm">"{footerLinks.brand.tagline}"</p>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-medium">
              {footerLinks.brand.desc}
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h4 className="text-gray-900 font-black uppercase tracking-widest text-[10px]">Quick Links</h4>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-gray-500 hover:text-red-600 transition-all text-sm relative group inline-block font-medium"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-red-600 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h4 className="text-gray-900 font-black uppercase tracking-widest text-[10px]">Contact Us</h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-500 text-sm font-medium">
                  <item.icon className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter & Socials */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h4 className="text-gray-900 font-black uppercase tracking-widest text-[10px]">Newsletter</h4>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email address"
                  className="w-full bg-gray-50 border border-gray-100 rounded-full px-6 py-3 text-sm text-gray-900 focus:outline-none focus:border-red-500/20 transition-all pr-12 font-medium"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition-all">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-gray-900 font-black uppercase tracking-widest text-[10px]">Follow Us</h4>
              <div className="flex gap-4">
                {footerLinks.socials.map((social) => (
                  <motion.a 
                    key={social.name}
                    href={social.href}
                    whileHover={{ y: -3, scale: 1.1 }}
                    className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all border border-gray-100"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
            © {currentYear} SnacksVerse. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-black text-gray-400">
            <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
