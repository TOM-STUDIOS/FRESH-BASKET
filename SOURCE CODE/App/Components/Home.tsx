import React, { useState, useMemo } from 'react';
import {
  Search, ShoppingCart, Heart, User, SlidersHorizontal,
  Star, TrendingUp, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { Product } from '../data/products';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { Badge, Chip, Slider, IconButton, Drawer } from '@mui/material';

const Home: React.FC = () => {
  const {
    cart,
    wishlist,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    selectedRating,
    setSelectedRating
  } = useApp();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'rating'>('featured');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS.filter(product => {
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Price range filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      // Rating filter
      if (selectedRating > 0 && product.avgRating < selectedRating) {
        return false;
      }

      return true;
    });

    // Sort
    switch (sortBy) {
      case 'price_low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.avgRating - a.avgRating);
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  }, [selectedCategory, searchQuery, priceRange, selectedRating, sortBy]);

  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs text-gray-500">Deliver to</div>
              <div className="text-sm font-medium">Koramangala, Bengaluru</div>
            </div>
            <div className="flex items-center gap-3">
              <IconButton onClick={() => window.location.href = '#/wishlist'}>
                <Badge badgeContent={wishlist.size} color="error">
                  <Heart className="w-5 h-5" />
                </Badge>
              </IconButton>
              <IconButton onClick={() => window.location.href = '#/cart'}>
                <Badge badgeContent={cartCount} color="primary">
                  <ShoppingCart className="w-5 h-5" />
                </Badge>
              </IconButton>
              <IconButton onClick={() => window.location.href = '#/profile'}>
                <User className="w-5 h-5" />
              </IconButton>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search groceries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-12 py-2.5 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={() => setShowFilters(true)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-200 rounded-md"
            >
              <SlidersHorizontal className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Category Chips */}
        <div className="max-w-7xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(category => (
            <Chip
              key={category}
              label={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              color={selectedCategory === category ? 'primary' : 'default'}
              size="small"
              className="cursor-pointer"
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Promo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 mb-6 flex items-center justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-green-600" />
              <span className="text-lg font-semibold text-green-900">Free delivery today!</span>
            </div>
            <p className="text-sm text-green-700">On orders above Rs. 499</p>
          </div>
          <div className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium">
            Free
          </div>
        </motion.div>

        {/* Featured Products */}
        {selectedCategory === 'All' && !searchQuery && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-semibold">Featured Products</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredProducts.map(product => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="text-4xl mb-2">{product.emoji}</div>
                  <h3 className="font-medium mb-1">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{product.avgRating}</span>
                    <span className="text-xs text-gray-400">({product.totalReviews})</span>
                  </div>
                  <div className="text-lg font-semibold text-green-600">₹{product.price}</div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Sort Options */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            All Products <span className="text-gray-400 font-normal">({filteredProducts.length})</span>
          </h2>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="featured">Featured</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onQuickView={() => setSelectedProduct(product)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>No products found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Filters Drawer */}
      <Drawer
        anchor="right"
        open={showFilters}
        onClose={() => setShowFilters(false)}
      >
        <div className="w-80 p-6">
          <h3 className="text-lg font-semibold mb-4">Filters</h3>

          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Price Range
            </label>
            <Slider
              value={priceRange}
              onChange={(_, newValue) => setPriceRange(newValue as [number, number])}
              valueLabelDisplay="auto"
              min={0}
              max={200}
              marks={[
                { value: 0, label: '₹0' },
                { value: 200, label: '₹200+' }
              ]}
            />
          </div>

          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Minimum Rating
            </label>
            <div className="flex gap-2">
              {[0, 3, 4, 4.5].map(rating => (
                <button
                  key={rating}
                  onClick={() => setSelectedRating(rating)}
                  className={`px-3 py-1.5 rounded-lg text-sm ${
                    selectedRating === rating
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {rating === 0 ? 'All' : `${rating}★+`}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setPriceRange([0, 200]);
              setSelectedRating(0);
              setShowFilters(false);
            }}
            className="w-full py-2.5 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300"
          >
            Reset Filters
          </button>
        </div>
      </Drawer>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default Home;
