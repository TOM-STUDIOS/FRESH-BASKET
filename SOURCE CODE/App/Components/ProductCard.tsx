import React from 'react';
import { Heart, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Product } from '../data/products';
import { IconButton } from '@mui/material';

interface ProductCardProps {
  product: Product;
  onQuickView: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { cart, wishlist, addToCart, updateQuantity, toggleWishlist } = useApp();

  const cartItem = cart.find(item => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;
  const isWishlisted = wishlist.has(product.id);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden relative group shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className="absolute top-2 right-2 z-10 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm"
      >
        <Heart
          className={`w-4 h-4 ${
            isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'
          }`}
        />
      </button>

      {/* Discount Badge */}
      {product.discount && (
        <div className="absolute top-2 left-2 z-10 bg-green-500 text-white text-xs px-2 py-0.5 rounded">
          {product.discount}
        </div>
      )}

      {/* Product Image/Emoji */}
      <div
        onClick={onQuickView}
        className="h-32 flex items-center justify-center bg-gray-50 cursor-pointer"
      >
        <div className="text-5xl">{product.emoji}</div>
      </div>

      <div className="p-3" onClick={onQuickView}>
        <h3 className="font-medium text-sm mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2">{product.weight}</p>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.avgRating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.totalReviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-green-600">₹{product.price}</span>

          {quantity === 0 ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="flex items-center justify-center w-7 h-7 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5"
            >
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="flex items-center justify-center w-6 h-6 border border-green-600 text-green-600 rounded-full hover:bg-green-50"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-sm font-medium min-w-[20px] text-center">{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="flex items-center justify-center w-6 h-6 border border-green-600 text-green-600 rounded-full hover:bg-green-50"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
