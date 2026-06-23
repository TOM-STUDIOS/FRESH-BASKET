import React, { useState } from 'react';
import { X, Star, Plus, Minus, Heart, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, Tabs, Tab } from '@mui/material';
import { useApp } from '../context/AppContext';
import { Product } from '../data/products';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { cart, wishlist, addToCart, updateQuantity, toggleWishlist } = useApp();
  const [activeTab, setActiveTab] = useState(0);

  const cartItem = cart.find(item => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;
  const isWishlisted = wishlist.has(product.id);

  return (
    <Dialog
      open={true}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        className: 'rounded-2xl max-h-[90vh]'
      }}
    >
      <div className="relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Header */}
        <div className="p-6 border-b">
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center">
              <span className="text-6xl">{product.emoji}</span>
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-2xl font-semibold mb-1">{product.name}</h2>
                  <p className="text-gray-600">{product.weight}</p>
                </div>
                {product.discount && (
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                    {product.discount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.avgRating}</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-sm text-gray-600">{product.totalReviews} reviews</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs text-gray-500">Origin:</span>
                <span className="text-sm font-medium">{product.origin}</span>
                <span className="text-gray-300">•</span>
                <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-green-600">₹{product.price}</span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'
                      }`}
                    />
                  </button>

                  {quantity === 0 ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-9 h-9 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-lg font-medium min-w-[30px] text-center">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-9 h-9 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          className="border-b px-6"
        >
          <Tab label="Description" />
          <Tab label="Nutrition" />
          <Tab label={`Reviews (${product.totalReviews})`} />
        </Tabs>

        {/* Tab Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === 0 && (
              <motion.div
                key="description"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </motion.div>
            )}

            {activeTab === 1 && (
              <motion.div
                key="nutrition"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h3 className="font-semibold mb-3">Nutrition Facts (per 100g)</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Calories</div>
                    <div className="text-lg font-semibold">{product.nutrition.calories} kcal</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Protein</div>
                    <div className="text-lg font-semibold">{product.nutrition.protein}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Carbs</div>
                    <div className="text-lg font-semibold">{product.nutrition.carbs}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Fat</div>
                    <div className="text-lg font-semibold">{product.nutrition.fat}</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 2 && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {product.reviews.length > 0 ? (
                  product.reviews.map(review => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-medium">{review.userName}</div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700 mb-2">{review.comment}</p>
                      <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" />
                        Helpful ({review.helpful})
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Dialog>
  );
};

export default ProductModal;
