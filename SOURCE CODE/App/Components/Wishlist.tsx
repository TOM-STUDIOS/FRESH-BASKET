import React from 'react';
import { ArrowLeft, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/productsWithImages';
import { toast } from 'sonner';
import Breadcrumb from './Breadcrumb';

const Wishlist: React.FC = () => {
  const { wishlist, addToCart, toggleWishlist } = useApp();

  const wishlistProducts = PRODUCTS.filter(p => wishlist.has(p.id));

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/'} aria-label="Go back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">Wishlist ({wishlist.size})</h1>
        </div>
        <Breadcrumb items={[{ label: 'Wishlist' }]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <div className="w-28 h-28 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <Heart className="w-14 h-14 text-red-300" />
              </div>
            </motion.div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Nothing saved yet</h2>
            <p className="text-gray-500 mb-1">Tap the ♥ on any product to save it here.</p>
            <p className="text-sm text-gray-400 mb-7">Build your wishlist and add to cart whenever you're ready!</p>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => window.location.href = '#/'}
              className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 shadow-md shadow-green-200"
            >
              Discover Products →
            </motion.button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {wishlistProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden bg-gray-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => {
                      toggleWishlist(product.id);
                      toast.success('Removed from wishlist');
                    }}
                    className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow"
                  >
                    <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                  </button>
                </div>

                <div className="p-3">
                  <div className="text-xs text-gray-500 mb-1">{product.brand}</div>
                  <h3 className="font-medium text-sm mb-1 line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">{product.weight}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                    {product.mrp > product.price && (
                      <span className="text-sm text-gray-400 line-through">₹{product.mrp}</span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      addToCart(product);
                      toast.success('Added to cart');
                    }}
                    className="w-full py-2 bg-green-600 text-white text-sm rounded-lg font-medium hover:bg-green-700 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
