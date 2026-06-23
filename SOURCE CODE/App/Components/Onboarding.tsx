import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ShoppingCart } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const SLIDES = [
  {
    icon: '🥦',
    emoji2: '🍎',
    emoji3: '🥛',
    title: 'Fresh Groceries, Delivered',
    subtitle: 'Over 500+ products — fruits, veggies, dairy, snacks and more — delivered fresh to your door.',
    bg: 'from-green-500 to-emerald-600',
    highlight: 'bg-green-100 text-green-700',
    cta: 'Next',
  },
  {
    icon: '🔍',
    emoji2: '🎯',
    emoji3: '⚡',
    title: 'Smart Search & Filters',
    subtitle: 'Find exactly what you need with AI-powered search, organic filters, ratings, and price ranges.',
    bg: 'from-blue-500 to-indigo-600',
    highlight: 'bg-blue-100 text-blue-700',
    cta: 'Next',
  },
  {
    icon: '📦',
    emoji2: '🚚',
    emoji3: '📍',
    title: 'Real-Time Order Tracking',
    subtitle: 'Track every step — Confirmed → Picking → Out for Delivery → Delivered. Always in the loop.',
    bg: 'from-orange-500 to-red-500',
    highlight: 'bg-orange-100 text-orange-700',
    cta: 'Next',
  },
  {
    icon: '🎁',
    emoji2: '⭐',
    emoji3: '💰',
    title: 'Earn Loyalty Rewards',
    subtitle: 'Every order earns you points. Redeem for discounts, free delivery, and exclusive perks.',
    bg: 'from-yellow-500 to-orange-400',
    highlight: 'bg-yellow-100 text-yellow-700',
    cta: 'Start Shopping',
  },
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = () => {
    if (current < SLIDES.length - 1) {
      setDirection(1);
      setCurrent(c => c + 1);
    } else {
      onComplete();
    }
  };

  const slide = SLIDES[current];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      {/* Skip */}
      <div className="fixed top-4 right-4 z-10">
        <button
          onClick={onComplete}
          className="text-sm text-gray-400 hover:text-gray-600 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm"
        >
          Skip
        </button>
      </div>

      <div className="w-full max-w-sm">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: 60 * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 * direction }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="flex flex-col items-center"
          >
            {/* Illustration */}
            <div className={`w-full rounded-3xl bg-gradient-to-br ${slide.bg} p-8 mb-8 flex flex-col items-center justify-center relative overflow-hidden`} style={{ minHeight: 280 }}>
              {/* Background circles */}
              <div className="absolute top-4 right-4 w-24 h-24 bg-white/10 rounded-full" />
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full" />

              {/* Floating emojis */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="text-[80px] mb-2 drop-shadow-xl"
              >
                {slide.icon}
              </motion.div>
              <div className="flex gap-4 mt-2">
                <motion.span
                  animate={{ y: [4, -4, 4] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: 0.3 }}
                  className="text-3xl"
                >
                  {slide.emoji2}
                </motion.span>
                <motion.span
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ repeat: Infinity, duration: 2.8, delay: 0.6 }}
                  className="text-3xl"
                >
                  {slide.emoji3}
                </motion.span>
              </div>

              {/* Step counter */}
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-white text-xs font-semibold">{current + 1}/{SLIDES.length}</span>
              </div>
            </div>

            {/* Text */}
            <div className="text-center px-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">{slide.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed">{slide.subtitle}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8 mb-6">
          {SLIDES.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
              animate={{ width: idx === current ? 24 : 8 }}
              className={`h-2 rounded-full transition-colors ${idx === current ? 'bg-green-600' : 'bg-gray-300'}`}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={goNext}
          className={`w-full py-4 rounded-2xl font-semibold text-white bg-gradient-to-r ${slide.bg} shadow-lg flex items-center justify-center gap-2 text-base`}
        >
          {slide.cta}
          {current < SLIDES.length - 1 ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ShoppingCart className="w-5 h-5" />
          )}
        </motion.button>

        {/* Brand */}
        <div className="text-center mt-4">
          <span className="text-xs text-gray-400">Powered by </span>
          <span className="text-xs font-semibold text-green-600">FreshBasket</span>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
