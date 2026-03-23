import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, collection, query, where, orderBy, onSnapshot, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../hooks/useAuth';
import { Order } from '../types';
import { Package, Clock, CheckCircle, Truck, User as UserIcon } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'orders'), 
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      setOrders(ordersData);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'orders');
    });

    return () => unsubscribe();
  }, [user]);

  if (!user) return null;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-[#fdfaf6]">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-white p-12 rounded-[3rem] mb-16 flex flex-col md:flex-row items-center gap-12 border border-gray-100 shadow-sm">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-red-600 shadow-2xl shadow-red-600/20">
            <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt="Profile" referrerPolicy="no-referrer" />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-5xl font-display font-black mb-2 text-gray-900">{user.displayName}</h2>
            <p className="text-gray-500 text-xl font-medium">{user.email}</p>
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
              <span className="px-4 py-1 bg-red-50 border border-red-100 text-red-600 text-xs font-black rounded-full uppercase tracking-widest">Premium Member</span>
              <span className="px-4 py-1 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-black rounded-full uppercase tracking-widest">{orders.length} Orders</span>
            </div>
          </div>
        </div>

        <h3 className="text-3xl font-display font-black mb-12 text-gray-900">Order History</h3>

        <div className="space-y-8">
          {orders.map((order) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-300" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900">Order #{order.id?.slice(-6).toUpperCase()}</h4>
                    <p className="text-xs text-gray-400 font-medium">{new Date(order.createdAt?.toDate()).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                    order.status === 'delivered' ? 'bg-green-50 text-green-600 border border-green-100' :
                    order.status === 'confirmed' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                    'bg-yellow-50 text-yellow-600 border border-yellow-100'
                  }`}>
                    {order.status === 'delivered' ? <CheckCircle className="w-3 h-3" /> :
                     order.status === 'confirmed' ? <Truck className="w-3 h-3" /> :
                     <Clock className="w-3 h-3" />}
                    {order.status}
                  </div>
                  <span className="text-xl font-black text-red-600">₹{order.totalPrice}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Items</h5>
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600 font-medium">{item.name} x {item.quantity}</span>
                        <span className="text-gray-900 font-black">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Delivery Address</h5>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    {order.address.street}, {order.address.city}, {order.address.state} - {order.address.zipCode}
                    <br />
                    <span className="text-gray-400">Phone: {order.address.phone}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

          {orders.length === 0 && !loading && (
            <div className="text-center py-40 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
              <Package className="w-16 h-16 text-gray-100 mx-auto mb-6" />
              <p className="text-gray-400 text-xl font-display font-black">No orders yet. Start your snack journey!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
