import { useState } from 'react';
import { motion } from 'motion/react';
import { auth, googleProvider, signInWithPopup } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { LogIn, Mail } from 'lucide-react';

export default function Auth() {
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6 bg-[#fdfaf6]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-xl text-center border border-gray-100"
      >
        <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-red-600/30">
          <LogIn className="text-white w-8 h-8" />
        </div>
        
        <h2 className="text-4xl font-display font-black mb-4 text-gray-900">Welcome Back</h2>
        <p className="text-gray-600 font-medium mb-12">Login to your account to order your favorite snacks.</p>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <button 
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-4 px-8 py-4 bg-white border border-gray-200 text-gray-900 font-black rounded-full hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>
          
          <button 
            disabled
            className="flex items-center justify-center gap-4 px-8 py-4 border border-gray-100 bg-gray-50 text-gray-300 font-black rounded-full cursor-not-allowed"
          >
            <Mail className="w-5 h-5" />
            Email Login (Coming Soon)
          </button>
        </div>

        <p className="mt-12 text-[10px] text-gray-400 uppercase tracking-widest font-black">
          Secure Login Powered by Firebase
        </p>
      </motion.div>
    </div>
  );
}
