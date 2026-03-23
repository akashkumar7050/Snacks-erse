import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, CreditCard, Smartphone, Landmark, Wallet, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';
import { useAuth } from '../hooks/useAuth';
import { db, addDoc, collection, handleFirestoreError, OperationType } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Cart({ 
  cart, 
  onUpdateQuantity, 
  onRemoveItem,
  onClearCart
}: { 
  cart: CartItem[]; 
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'card' | 'bank' | 'paylater'>('upi');
  const [upiId, setUpiId] = useState('');
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: ''
  });

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    if (cart.length === 0) return;

    setIsOrdering(true);
    try {
      const orderData = {
        userId: user.uid,
        items: cart.map(item => ({
          snackId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalPrice,
        address,
        paymentMode,
        upiId: paymentMode === 'upi' ? upiId : null,
        status: 'pending',
        createdAt: new Date()
      };

      await addDoc(collection(db, 'orders'), orderData);
      setOrderSuccess(true);
      onClearCart();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'orders');
    } finally {
      setIsOrdering(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-6 bg-[#fdfaf6]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[2.5rem] text-center border border-gray-100 shadow-xl"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="text-green-500 w-12 h-12" />
          </div>
          <h2 className="text-4xl font-display font-black mb-4 text-gray-900">Order Placed!</h2>
          <p className="text-gray-600 font-medium mb-12">Your snacks are being prepared. You can track your order in your profile.</p>
          
          {paymentMode === 'upi' && (
            <div className="mb-8 p-6 bg-red-50 rounded-3xl border border-red-100">
              <p className="text-sm text-red-600 font-black mb-4 uppercase tracking-widest">Complete Payment</p>
              <a 
                href={`upi://pay?pa=7050413141-4@ybl&pn=SnackVerse&am=${totalPrice + 20}&cu=INR`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-red-600 text-white font-black rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 w-full"
              >
                <Smartphone className="w-5 h-5" />
                Pay via UPI App
              </a>
              <p className="mt-4 text-[10px] text-gray-400 font-medium">Click above to open your UPI app and pay ₹{totalPrice + 20}</p>
            </div>
          )}

          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 bg-gray-900 text-white font-black rounded-full hover:bg-black transition-all shadow-lg shadow-gray-900/20"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-[#fdfaf6]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-display font-black mb-16 text-gray-900">Your Cart</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-6 rounded-[2rem] flex items-center gap-6 group border border-gray-100 shadow-sm hover:shadow-md transition-all"
                >
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-black mb-1 text-gray-900">{item.name}</h3>
                    <p className="text-red-600 font-black">₹{item.price}</p>
                  </div>

                  <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-full">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors text-gray-600"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-black w-4 text-center text-gray-900">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors text-gray-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="p-3 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {cart.length === 0 && (
              <div className="text-center py-20 bg-white rounded-[2rem] border border-gray-100 shadow-sm">
                <p className="text-gray-400 text-xl font-display font-black">Your cart is empty.</p>
                <button 
                  onClick={() => navigate('/menu')}
                  className="mt-8 px-8 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all font-black shadow-lg shadow-red-600/20"
                >
                  Explore Menu
                </button>
              </div>
            )}
          </div>

          {/* Checkout Form */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-display font-black mb-8 text-gray-900">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Delivery Fee</span>
                  <span>₹20</span>
                </div>
                <div className="h-[1px] bg-gray-100" />
                <div className="flex justify-between text-xl font-black text-gray-900">
                  <span>Total</span>
                  <span className="text-red-600">₹{totalPrice + 20}</span>
                </div>
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Delivery Address</h4>
                  <input 
                    required
                    placeholder="Street Address"
                    value={address.street}
                    onChange={(e) => setAddress({...address, street: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm font-medium border border-transparent focus:border-red-500/20"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      required
                      placeholder="City"
                      value={address.city}
                      onChange={(e) => setAddress({...address, city: e.target.value})}
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm font-medium border border-transparent focus:border-red-500/20"
                    />
                    <input 
                      required
                      placeholder="Zip Code"
                      value={address.zipCode}
                      onChange={(e) => setAddress({...address, zipCode: e.target.value})}
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm font-medium border border-transparent focus:border-red-500/20"
                    />
                  </div>
                  <input 
                    required
                    placeholder="Phone Number"
                    value={address.phone}
                    onChange={(e) => setAddress({...address, phone: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm font-medium border border-transparent focus:border-red-500/20"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Payment Mode</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'upi', icon: Smartphone, label: 'UPI' },
                      { id: 'card', icon: CreditCard, label: 'Card' },
                      { id: 'bank', icon: Landmark, label: 'Bank' },
                      { id: 'paylater', icon: Wallet, label: 'Paylater' }
                    ].map((mode) => (
                      <button 
                        key={mode.id}
                        type="button"
                        onClick={() => setPaymentMode(mode.id as any)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${paymentMode === mode.id ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-gray-50 border-transparent text-gray-600 hover:bg-gray-100'}`}
                      >
                        <mode.icon className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{mode.label}</span>
                      </button>
                    ))}
                  </div>

                  {paymentMode === 'upi' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2"
                    >
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Your UPI ID</label>
                      <input 
                        required
                        placeholder="e.g. user@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full px-6 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm font-medium border border-transparent focus:border-red-500/20"
                      />
                    </motion.div>
                  )}
                </div>

                <button 
                  type="submit"
                  disabled={isOrdering || cart.length === 0}
                  className="w-full py-4 bg-red-600 text-white font-black rounded-full hover:bg-red-700 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 shadow-xl shadow-red-600/20"
                >
                  {isOrdering ? 'Processing...' : `Place Order (₹${totalPrice + 20})`}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
