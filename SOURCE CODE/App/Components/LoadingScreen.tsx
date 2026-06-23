import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

const ITEMS = ['🍎', '🥦', '🍇', '🥕', '🥛', '🍋', '🥑', '🍓', '🌽', '🧅', '🍞', '☕'];

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [tip] = useState(() => {
    const tips = [
      'Fresh produce sourced daily 🌱',
      'Over 134 products available 🛒',
      'Delivered in under 30 minutes ⚡',
      'Farm-fresh, always 🚜',
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => Math.min(p + Math.random() * 18, 95));
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #065f46 0%, #16a34a 40%, #22c55e 80%, #4ade80 100%)' }}
    >
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

      {/* Orbiting food items */}
      {ITEMS.map((item, i) => {
        const angle = (i / ITEMS.length) * 360;
        const radius = 140;
        const delay = i * 0.15;
        return (
          <motion.div
            key={i}
            className="absolute text-3xl select-none"
            style={{ zIndex: 1 }}
            animate={{
              rotate: [angle, angle + 360],
              x: [
                Math.cos((angle * Math.PI) / 180) * radius,
                Math.cos(((angle + 360) * Math.PI) / 180) * radius,
              ],
              y: [
                Math.sin((angle * Math.PI) / 180) * radius,
                Math.sin(((angle + 360) * Math.PI) / 180) * radius,
              ],
              scale: [0.7, 1.1, 0.7],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
              delay,
            }}
          >
            {item}
          </motion.div>
        );
      })}

      {/* Center logo */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        <motion.div
          className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl mb-5"
          animate={{ boxShadow: ['0 0 0 0 rgba(255,255,255,0.4)', '0 0 0 20px rgba(255,255,255,0)', '0 0 0 0 rgba(255,255,255,0)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ShoppingCart className="w-12 h-12 text-green-600" />
        </motion.div>

        <motion.h1
          className="text-white text-3xl font-black mb-1 tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          FreshBasket
        </motion.h1>
        <motion.p
          className="text-green-100 text-sm mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {tip}
        </motion.p>

        {/* Progress bar */}
        <div className="w-56 h-1.5 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.2 }}
          />
        </div>
        <div className="mt-2 text-white/60 text-xs">{Math.round(progress)}%</div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
