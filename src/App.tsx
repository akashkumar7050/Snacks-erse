/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import { Snack, CartItem } from './types';
import { CheckCircle2 } from 'lucide-react';

// Lazy loading components
const Home = lazy(() => import('./components/Home'));
const Menu = lazy(() => import('./components/Menu'));
const Story = lazy(() => import('./components/Story'));
const Reviews = lazy(() => import('./components/Reviews'));
const Cart = lazy(() => import('./components/Cart'));
const Auth = lazy(() => import('./components/Auth'));
const Profile = lazy(() => import('./components/Profile'));
const Footer = lazy(() => import('./components/Footer'));

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#050505] z-[100] flex items-center justify-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        className="text-4xl font-display font-bold tracking-tighter"
      >
        SNACK<span className="text-orange-600">VERSE</span>
      </motion.div>
    </div>
  );
}

function Toast({ message, onClear }: { message: string; onClear: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClear, 3000);
    return () => clearTimeout(timer);
  }, [onClear]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: 50, x: '-50%' }}
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[1000] glass px-8 py-4 rounded-full flex items-center gap-3 border-orange-500/50 shadow-2xl shadow-orange-600/20"
    >
      <CheckCircle2 className="text-orange-500 w-5 h-5" />
      <span className="text-sm font-bold text-white">{message}</span>
    </motion.div>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    // Simulate initial load animation
    const timer = setTimeout(() => setIsInitialLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (snack: Snack) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === snack.id);
      if (existing) {
        return prev.map(item => item.id === snack.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...snack, quantity: 1 }];
    });
    setToast(`${snack.name} added to cart!`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => setCart([]);

  if (isInitialLoading) return <LoadingScreen />;

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen">
        <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
        
        <AnimatePresence>
          {toast && <Toast message={toast} onClear={() => setToast(null)} />}
        </AnimatePresence>

        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<PageTransition><Home onAddToCart={handleAddToCart} /></PageTransition>} />
            <Route path="/menu" element={<PageTransition><Menu onAddToCart={handleAddToCart} /></PageTransition>} />
            <Route path="/story" element={<PageTransition><Story /></PageTransition>} />
            <Route path="/reviews" element={<PageTransition><Reviews /></PageTransition>} />
            <Route path="/cart" element={<PageTransition><Cart cart={cart} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onClearCart={handleClearCart} /></PageTransition>} />
            <Route path="/login" element={<PageTransition><Auth /></PageTransition>} />
            <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
          </Routes>
        </Suspense>

        <Footer />
      </div>
    </Router>
  );
}
