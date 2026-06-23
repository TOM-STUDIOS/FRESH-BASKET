import React from 'react';
import { Heart, Plus, Minus, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Product } from '../data/productsWithImages';

interface ProductCardNewProps {
  product: Product;
  onQuickView: () => void;
}

const ProductCardNew: React.FC<ProductCardNewProps> = ({ product, onQuickView }) => {
  const { cart, wishlist, addToCart, updateQuantity, toggleWishlist } = useApp();

  const cartItem = cart.find(item => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;
  const isWishlisted = wishlist.has(product.id);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden relative group shadow-sm hover:shadow-lg transition-all"
    >
      {/* Discount Badge */}
      {product.discountPercent && product.discountPercent > 0 && (
        <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          {product.discountPercent}% OFF
        </div>
      )}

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

      {/* Product Image */}
      <div
        onClick={onQuickView}
        className="h-40 overflow-hidden bg-gray-100 cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-3" onClick={onQuickView}>
        {/* Brand */}
        <div className="text-xs text-gray-500 mb-1">{product.brand}</div>

        {/* Product Name */}
        <h3 className="font-medium text-sm mb-1 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>

        {/* Weight */}
        <p className="text-xs text-gray-500 mb-2">{product.weight}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-0.5 bg-green-600 text-white px-1.5 py-0.5 rounded text-xs font-medium">
            <Star className="w-3 h-3 fill-white" />
            <span>{product.avgRating}</span>
          </div>
          <span className="text-xs text-gray-500">({product.totalReviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
          {product.mrp > product.price && (
            <span className="text-sm text-gray-400 line-through">₹{product.mrp}</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <div onClick={(e) => e.stopPropagation()}>
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(product)}
              className="w-full py-2 bg-green-600 text-white text-sm rounded-lg font-medium hover:bg-green-700 flex items-center justify-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          ) : (
            <div className="flex items-center justify-between bg-green-50 border-2 border-green-600 rounded-lg px-2 py-1.5">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-7 h-7 flex items-center justify-center text-green-600 hover:bg-green-100 rounded-md"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-green-600 min-w-[24px] text-center">{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-7 h-7 flex items-center justify-center text-green-600 hover:bg-green-100 rounded-md"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCardNew;
