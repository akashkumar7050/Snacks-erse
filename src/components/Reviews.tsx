import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Plus, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db, collection, addDoc, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../hooks/useAuth';
import { Review } from '../types';

export default function Reviews() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
      setReviews(reviewsData);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'reviews');
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        userId: user.uid,
        userName: user.displayName || 'Anonymous',
        rating: newReview.rating,
        comment: newReview.comment,
        createdAt: new Date()
      });
      setNewReview({ rating: 5, comment: '' });
      setShowForm(false);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'reviews');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-[#fdfaf6]">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-5xl md:text-6xl font-display font-black mb-4 tracking-tighter text-gray-900">Customer Reviews</h2>
            <p className="text-gray-500 text-lg font-medium">What our snack lovers are saying about us.</p>
          </div>
          
          {user ? (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(!showForm)}
              className="px-10 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all flex items-center gap-3 shadow-lg shadow-red-600/20 group"
            >
              <Plus className={`w-5 h-5 transition-transform duration-300 ${showForm ? 'rotate-45' : ''}`} />
              {showForm ? 'Close Form' : 'Write a Review'}
            </motion.button>
          ) : (
            <Link 
              to="/login"
              className="px-10 py-4 bg-white text-gray-400 hover:text-red-600 font-bold rounded-full transition-all flex items-center gap-3 border border-gray-100 hover:border-red-500/50 shadow-sm"
            >
              Login to Review
            </Link>
          )}
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-16"
            >
              <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] space-y-8 border border-gray-100 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />
                
                <div className="flex flex-col gap-6">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-red-600">Your Rating</label>
                  <div className="flex gap-4">
                    {[1, 2, 3, 4, 5].map(star => (
                      <motion.button 
                        key={star}
                        type="button"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className={`p-1 transition-all ${newReview.rating >= star ? 'text-yellow-500' : 'text-gray-200'}`}
                      >
                        <Star className={`w-10 h-10 ${newReview.rating >= star ? 'fill-current' : ''}`} />
                      </motion.button>
                    ))}
                  </div>
                  <p className="text-gray-400 text-xs font-bold">
                    {newReview.rating === 1 && "Poor - Needs improvement"}
                    {newReview.rating === 2 && "Fair - Could be better"}
                    {newReview.rating === 3 && "Good - Enjoyed it"}
                    {newReview.rating === 4 && "Great - Loved the taste"}
                    {newReview.rating === 5 && "Excellent - Perfect snack!"}
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-red-600">Your Experience</label>
                  <textarea 
                    required
                    placeholder="Tell us what you loved about our snacks..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full h-40 px-8 py-6 bg-gray-50 border border-gray-100 rounded-3xl focus:outline-none focus:border-red-500/50 text-gray-900 transition-all resize-none leading-relaxed placeholder:text-gray-300"
                  />
                </div>

                <div className="flex justify-end items-center gap-8">
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-gray-400 hover:text-red-600 transition-colors text-sm font-bold uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="px-12 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all disabled:opacity-50 shadow-xl shadow-red-600/20"
                  >
                    {isSubmitting ? 'Posting...' : 'Post Review'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{review.userName}</h4>
                    <p className="text-xs text-gray-400 font-medium">
                      {review.createdAt?.toDate ? new Date(review.createdAt.toDate()).toLocaleDateString() : (review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'Just now')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-gray-900">{review.rating}</span>
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed italic font-medium">
                "{review.comment}"
              </p>
            </motion.div>
          ))}
        </div>

        {reviews.length === 0 && (
          <div className="text-center py-40 bg-white rounded-[2.5rem] border border-gray-100">
            <MessageSquare className="w-16 h-16 text-gray-100 mx-auto mb-6" />
            <p className="text-gray-400 text-xl font-display font-bold">No reviews yet. Be the first to share your experience!</p>
          </div>
        )}
      </div>
    </div>
  );
}
