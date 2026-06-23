import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search, ShoppingCart, Heart, User, SlidersHorizontal,
  Star, TrendingUp, Sparkles, ChevronRight, MapPin, Clock,
  Tag, Gift, BookOpen, ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES, DEALS } from '../data/productsWithImages';
import { Product } from '../data/productsWithImages';
import ProductCardNew from './ProductCardNew';
import ProductModalNew from './ProductModalNew';
import LoadingScreen from './LoadingScreen';
import { Badge, IconButton, Drawer, Slider } from '@mui/material';

// ── Countdown hook ──────────────────────────────────────────────────────────
function useCountdown(targetTime: string) {
  const [t, setT] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const upd = () => {
      const d = new Date(targetTime).getTime() - Date.now();
      if (d <= 0) { setT({ h: 0, m: 0, s: 0 }); return; }
      setT({ h: Math.floor(d / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000) });
    };
    upd(); const id = setInterval(upd, 1000); return () => clearInterval(id);
  }, [targetTime]);
  return t;
}

// ── Banner data ─────────────────────────────────────────────────────────────
const BANNERS = [
  {
    id: 1,
    tag: '🔥 FLASH SALE',
    title: 'Up to 50% OFF',
    subtitle: 'Fresh Fruits & Vegetables',
    cta: 'Shop Now',
    emojis: ['🍎', '🥦', '🍇', '🥕', '🍋'],
    bg: 'from-[#1a1a2e] via-[#16213e] to-[#0f3460]',
    accent: '#e94560',
    accentText: 'text-red-400',
    tagBg: 'bg-red-500',
    ctaBg: 'bg-red-500 hover:bg-red-600',
    shape: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)',
  },
  {
    id: 2,
    tag: '🌿 ORGANIC',
    title: 'Farm to Table',
    subtitle: 'Certified organic, delivered fresh',
    cta: 'Explore',
    emojis: ['🥑', '🫐', '🍓', '🍒', '🥝'],
    bg: 'from-[#134e5e] via-[#1a6b4a] to-[#71b280]',
    accent: '#a8ff78',
    accentText: 'text-lime-300',
    tagBg: 'bg-lime-500',
    ctaBg: 'bg-lime-500 hover:bg-lime-600',
    shape: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
  },
  {
    id: 3,
    tag: '🐟 FRESH CATCH',
    title: 'Seafood & Meats',
    subtitle: 'Premium cuts, delivered chilled',
    cta: 'Order Now',
    emojis: ['🐟', '🦐', '🦀', '🥩', '🍗'],
    bg: 'from-[#0f2027] via-[#203a43] to-[#2c5364]',
    accent: '#00b4d8',
    accentText: 'text-cyan-300',
    tagBg: 'bg-cyan-500',
    ctaBg: 'bg-cyan-500 hover:bg-cyan-600',
    shape: 'polygon(0 0, 100% 0, 100% 100%, 15% 100%)',
  },
  {
    id: 4,
    tag: '☕ NEW ARRIVALS',
    title: 'Artisan Bakery',
    subtitle: 'Baked fresh every morning',
    cta: 'Taste Now',
    emojis: ['🥐', '🍩', '🎂', '🧁', '🍰'],
    bg: 'from-[#6a3093] via-[#a044ff] to-[#e040fb]',
    accent: '#ffd700',
    accentText: 'text-yellow-300',
    tagBg: 'bg-yellow-500',
    ctaBg: 'bg-yellow-500 hover:bg-yellow-600',
    shape: 'polygon(0 0, 85% 0, 100% 100%, 0% 100%)',
  },
];

// ── Main Component ───────────────────────────────────────────────────────────
const HomeNew: React.FC = () => {
  const { cart, wishlist, user, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, priceRange, setPriceRange, selectedRating, setSelectedRating } = useApp();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'rating'>('featured');
  const [currentBanner, setCurrentBanner] = useState(0);
  const [dietaryFilter, setDietaryFilter] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const catScrollRef = useRef<HTMLDivElement>(null);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const dealEndsAt = DEALS[0].endsAt || new Date(Date.now() + 6 * 3600000).toISOString();
  const countdown = useCountdown(dealEndsAt);

  // Loading
  useEffect(() => { const t = setTimeout(() => setIsLoading(false), 1800); return () => clearTimeout(t); }, []);

  // Banner auto-rotate
  useEffect(() => {
    const t = setInterval(() => setCurrentBanner(p => (p + 1) % BANNERS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const filteredProducts = useMemo(() => {
    let f = PRODUCTS.filter(p => {
      if (selectedCategory !== 'all' && p.category.toLowerCase() !== selectedCategory) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))) return false;
      if (p.price < priceRange[0] || (priceRange[1] < 500 && p.price > priceRange[1])) return false;
      if (selectedRating > 0 && p.avgRating < selectedRating) return false;
      if (dietaryFilter.includes('organic') && !p.tags.includes('organic')) return false;
      if (dietaryFilter.includes('new') && !p.newArrival) return false;
      return true;
    });
    switch (sortBy) {
      case 'price_low': f.sort((a, b) => a.price - b.price); break;
      case 'price_high': f.sort((a, b) => b.price - a.price); break;
      case 'rating': f.sort((a, b) => b.avgRating - a.avgRating); break;
      default: f.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return f;
  }, [selectedCategory, searchQuery, priceRange, selectedRating, sortBy, dietaryFilter]);

  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 6);
  const bestSellers = PRODUCTS.filter(p => p.bestSeller).slice(0, 6);
  const dealProducts = DEALS[0].products.map(id => PRODUCTS.find(p => p.id === id)!).filter(Boolean);
  const newArrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 6);
  const loyaltyPoints = 240 + (cart.length * 10);

  if (isLoading) return <LoadingScreen />;

  const banner = BANNERS[currentBanner];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* ── Sticky Header ── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 pt-3 pb-2">
          {/* Top row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-base font-black text-gray-900 leading-tight">FreshBasket</h1>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3 text-green-600" />
                  <span>Koramangala, Bengaluru</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {user && (
                <div className="hidden sm:flex items-center gap-1.5 mr-1 bg-yellow-50 px-2.5 py-1 rounded-full border border-yellow-200">
                  <Gift className="w-3.5 h-3.5 text-yellow-600" />
                  <span className="text-xs font-semibold text-yellow-700">{loyaltyPoints} pts</span>
                </div>
              )}
              <IconButton size="small" onClick={() => window.location.href = '#/wishlist'}>
                <Badge badgeContent={wishlist.size} color="error">
                  <Heart className="w-5 h-5 text-gray-600" />
                </Badge>
              </IconButton>
              <IconButton size="small" onClick={() => window.location.href = '#/cart'}>
                <Badge badgeContent={cartCount} color="primary">
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                </Badge>
              </IconButton>
              <IconButton size="small" onClick={() => window.location.href = '#/profile'}>
                <User className="w-5 h-5 text-gray-600" />
              </IconButton>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search groceries, fruits, dairy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-12 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button onClick={() => setShowFilters(true)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-200 rounded-lg">
              <SlidersHorizontal className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* ── CATEGORY TILES ── */}
        <div className="pb-3 px-2">
          <div ref={catScrollRef} className="flex gap-2.5 overflow-x-auto scrollbar-hide px-2">
            {CATEGORIES.map(cat => {
              const isActive = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  whileTap={{ scale: 0.92 }}
                  className={`flex-shrink-0 flex flex-col items-center gap-1 group`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-sm transition-all ${isActive ? 'ring-2 ring-offset-2 ring-green-500 scale-110 shadow-lg' : 'opacity-80 hover:opacity-100'}`}>
                    <span className="text-2xl">{cat.icon}</span>
                  </div>
                  <span className={`text-[10px] font-semibold whitespace-nowrap ${isActive ? 'text-green-600' : 'text-gray-600'}`}>
                    {cat.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-6">

        {/* ── HERO BANNER ── */}
        <div className="relative h-48 md:h-60 rounded-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`absolute inset-0 bg-gradient-to-r ${banner.bg} flex items-center overflow-hidden`}
            >
              {/* Geometric background shape */}
              <div
                className="absolute right-0 top-0 bottom-0 w-2/5 opacity-10"
                style={{ background: `radial-gradient(ellipse at center, ${banner.accent} 0%, transparent 70%)` }}
              />

              {/* Floating emojis */}
              {banner.emojis.map((e, i) => (
                <motion.span
                  key={i}
                  className="absolute text-3xl md:text-4xl select-none"
                  style={{ right: `${8 + i * 12}%`, top: i % 2 === 0 ? '10%' : '55%' }}
                  animate={{ y: [-8, 8, -8], rotate: [-5, 5, -5] }}
                  transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {e}
                </motion.span>
              ))}

              {/* Content */}
              <div className="pl-6 md:pl-10 relative z-10 max-w-xs">
                <span className={`inline-block text-white text-[10px] font-bold px-2.5 py-1 rounded-full mb-2 ${banner.tagBg}`}>
                  {banner.tag}
                </span>
                <h2 className={`text-3xl md:text-4xl font-black text-white leading-tight mb-1`}>
                  {banner.title}
                </h2>
                <p className="text-white/70 text-sm mb-4">{banner.subtitle}</p>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className={`px-5 py-2 ${banner.ctaBg} text-white rounded-xl font-bold text-sm flex items-center gap-1.5 transition-colors`}
                >
                  {banner.cta} <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {BANNERS.map((_, i) => (
              <button key={i} onClick={() => setCurrentBanner(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentBanner ? 'bg-white w-6' : 'bg-white/40 w-1.5'}`} />
            ))}
          </div>

          {/* Nav arrows */}
          <button onClick={() => setCurrentBanner(p => (p - 1 + BANNERS.length) % BANNERS.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/50 z-10">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => setCurrentBanner(p => (p + 1) % BANNERS.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/50 z-10">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* ── Loyalty Banner ── */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => window.location.href = '#/loyalty'}
            className="cursor-pointer rounded-xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #ef4444 100%)' }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <div className="text-white/80 text-xs font-medium mb-0.5">Your Loyalty Points</div>
                <div className="text-white text-2xl font-black">{loyaltyPoints} pts</div>
                <div className="text-white/70 text-xs mt-0.5">Tap to redeem on next order</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-4xl">🎁</div>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Deal of the Day ── */}
        {dealProducts.length > 0 && !searchQuery && selectedCategory === 'all' && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center">
                  <Tag className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Deal of the Day</h2>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-red-600 px-3 py-1.5 rounded-full">
                <Clock className="w-3 h-3 text-white" />
                <span className="text-xs font-mono font-bold text-white">
                  {String(countdown.h).padStart(2, '0')}:{String(countdown.m).padStart(2, '0')}:{String(countdown.s).padStart(2, '0')}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {dealProducts.map(p => <ProductCardNew key={p.id} product={p} onQuickView={() => setSelectedProduct(p)} />)}
            </div>
          </section>
        )}

        {/* ── Featured ── */}
        {selectedCategory === 'all' && !searchQuery && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-green-600" />
                </div>
                <h2 className="text-base font-bold text-gray-900">Featured</h2>
              </div>
              <button className="text-green-600 text-sm font-semibold flex items-center gap-0.5">
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {featuredProducts.map(p => <ProductCardNew key={p.id} product={p} onQuickView={() => setSelectedProduct(p)} />)}
            </div>
          </section>
        )}

        {/* ── Best Sellers ── */}
        {selectedCategory === 'all' && !searchQuery && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-orange-600" />
              </div>
              <h2 className="text-base font-bold text-gray-900">Best Sellers</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {bestSellers.map(p => <ProductCardNew key={p.id} product={p} onQuickView={() => setSelectedProduct(p)} />)}
            </div>
          </section>
        )}

        {/* ── New Arrivals ── */}
        {selectedCategory === 'all' && !searchQuery && newArrivals.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                <Star className="w-4 h-4 text-blue-600" />
              </div>
              <h2 className="text-base font-bold text-gray-900">New Arrivals</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {newArrivals.map(p => <ProductCardNew key={p.id} product={p} onQuickView={() => setSelectedProduct(p)} />)}
            </div>
          </section>
        )}

        {/* ── UX Guide mini-banner ── */}
        {selectedCategory === 'all' && !searchQuery && (
          <motion.div
            whileTap={{ scale: 0.98 }}
            onClick={() => window.location.href = '#/ux-guide'}
            className="cursor-pointer bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl p-4 flex items-center justify-between"
          >
            <div>
              <div className="text-white/70 text-xs mb-0.5">Interactive Learning</div>
              <div className="text-white font-bold">UI/UX Design Guide A–Z</div>
              <div className="text-white/60 text-xs mt-0.5">26 principles applied in this app</div>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-7 h-7 text-white/80" />
              <ChevronRight className="w-4 h-4 text-white" />
            </div>
          </motion.div>
        )}

        {/* ── All / Filtered Products ── */}
        <section>
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <h2 className="text-base font-bold text-gray-900">
              {searchQuery ? `"${searchQuery}"` : selectedCategory === 'all' ? 'All Products' : CATEGORIES.find(c => c.id === selectedCategory)?.name ?? 'Products'}
              <span className="text-gray-400 font-normal text-sm ml-2">({filteredProducts.length})</span>
            </h2>
            <div className="flex items-center gap-2">
              {['organic', 'new'].map(f => (
                <button key={f} onClick={() => setDietaryFilter(p => p.includes(f) ? p.filter(x => x !== f) : [...p, f])}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${dietaryFilter.includes(f) ? 'bg-green-600 text-white border-green-600' : 'border-gray-300 text-gray-600'}`}>
                  {f === 'organic' ? '🌿 Organic' : '✨ New'}
                </button>
              ))}
              <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}
                className="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                <option value="featured">Featured</option>
                <option value="price_low">↑ Price</option>
                <option value="price_high">↓ Price</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            <AnimatePresence>
              {filteredProducts.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: Math.min(i * 0.02, 0.3) }}>
                  <ProductCardNew product={p} onQuickView={() => setSelectedProduct(p)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="font-medium">No products found</p>
              <p className="text-sm mt-1">Try different filters or search terms</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setDietaryFilter([]); }}
                className="mt-4 px-5 py-2 bg-green-600 text-white rounded-xl text-sm font-semibold hover:bg-green-700">
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>

      {/* ── Filters Drawer ── */}
      <Drawer anchor="right" open={showFilters} onClose={() => setShowFilters(false)}>
        <div className="w-72 p-5">
          <h3 className="text-lg font-bold mb-5">Filter Products</h3>
          <div className="mb-6">
            <label className="text-sm font-semibold text-gray-700 mb-3 block">Price Range</label>
            <Slider value={priceRange} onChange={(_, v) => setPriceRange(v as [number, number])}
              valueLabelDisplay="auto" valueLabelFormat={v => `₹${v}`} min={0} max={500}
              marks={[{ value: 0, label: '₹0' }, { value: 500, label: '₹500+' }]}
              sx={{ color: '#16a34a' }} />
          </div>
          <div className="mb-6">
            <label className="text-sm font-semibold text-gray-700 mb-3 block">Minimum Rating</label>
            <div className="flex gap-2 flex-wrap">
              {[0, 3, 4, 4.5].map(r => (
                <button key={r} onClick={() => setSelectedRating(r)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium ${selectedRating === r ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  {r === 0 ? 'All' : `${r}★+`}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-6">
            <label className="text-sm font-semibold text-gray-700 mb-3 block">Quick Filters</label>
            {[{ key: 'organic', label: '🌿 Organic Only' }, { key: 'new', label: '✨ New Arrivals' }].map(f => (
              <button key={f.key} onClick={() => setDietaryFilter(p => p.includes(f.key) ? p.filter(x => x !== f.key) : [...p, f.key])}
                className={`w-full mb-2 py-2 px-3 rounded-lg text-sm text-left border transition-all ${dietaryFilter.includes(f.key) ? 'bg-green-50 border-green-500 text-green-700 font-medium' : 'border-gray-200 text-gray-700'}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => { setPriceRange([0, 500]); setSelectedRating(0); setDietaryFilter([]); }}
              className="flex-1 py-2.5 bg-gray-200 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-300">
              Reset
            </button>
            <button onClick={() => setShowFilters(false)}
              className="flex-1 py-2.5 bg-green-600 text-white rounded-xl font-semibold text-sm hover:bg-green-700">
              Apply
            </button>
          </div>
        </div>
      </Drawer>

      {selectedProduct && <ProductModalNew product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  );
};

export default HomeNew;
