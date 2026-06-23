import React, { useState } from 'react';
import { X, Star, Plus, Minus, Heart, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Dialog, Tabs, Tab } from '@mui/material';
import { useApp } from '../context/AppContext';
import { Product } from '../data/productsWithImages';

interface ProductModalNewProps {
  product: Product;
  onClose: () => void;
}

const ProductModalNew: React.FC<ProductModalNewProps> = ({ product, onClose }) => {
  const { cart, wishlist, addToCart, updateQuantity, toggleWishlist } = useApp();
  const [activeTab, setActiveTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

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
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 border-b">
          <div className="flex gap-6">
            {/* Images */}
            <div className="flex-shrink-0 w-64">
              <div className="h-64 bg-gray-100 rounded-xl overflow-hidden mb-2">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        selectedImage === idx ? 'border-green-600' : 'border-gray-200'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
                  <h2 className="text-2xl font-bold mb-1">{product.name}</h2>
                  <p className="text-gray-600">{product.weight}</p>
                </div>
                {product.discountPercent && (
                  <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                  <Star className="w-4 h-4 fill-white" />
                  <span>{product.avgRating}</span>
                </div>
                <span className="text-sm text-gray-600">{product.totalReviews} reviews</span>
              </div>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
                {product.mrp > product.price && (
                  <>
                    <span className="text-xl text-gray-400 line-through">₹{product.mrp}</span>
                    <span className="text-green-600 font-medium">Save ₹{product.mrp - product.price}</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? `In Stock (${product.stockCount} available)` : 'Out of Stock'}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="p-2.5 rounded-lg border-2 border-gray-300 hover:border-red-500 hover:bg-red-50"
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
                    className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add to Cart
                  </button>
                ) : (
                  <div className="flex-1 flex items-center justify-between bg-green-50 border-2 border-green-600 rounded-lg px-4 py-2">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-9 h-9 flex items-center justify-center text-green-600 hover:bg-green-100 rounded-md"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-lg font-bold text-green-600">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center text-green-600 hover:bg-green-100 rounded-md"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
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
          {activeTab === 0 && (
            <div>
              <p className="text-gray-700 leading-relaxed mb-4">{product.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Origin:</span> {product.origin}
                </div>
                <div>
                  <span className="font-medium">Brand:</span> {product.brand}
                </div>
              </div>
            </div>
          )}

          {activeTab === 1 && (
            <div>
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
            </div>
          )}

          {activeTab === 2 && (
            <div className="space-y-4">
              {product.reviews.length > 0 ? (
                product.reviews.map(review => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center font-semibold text-green-700">
                        {review.userAvatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div className="font-medium">{review.userName}</div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <div className="flex gap-0.5 my-1">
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
                        <p className="text-gray-700 text-sm mb-2">{review.comment}</p>
                        <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3" />
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default ProductModalNew;
