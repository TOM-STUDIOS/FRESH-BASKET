import React, { useState } from 'react';
import { ArrowLeft, Plus, Minus, Trash2, Tag, ShoppingBag, MoveRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import Breadcrumb from './Breadcrumb';

const Cart: React.FC = () => {
  const {
    cart,
    savedItems,
    updateQuantity,
    removeFromCart,
    saveForLater,
    moveToCart,
    getCartTotal,
    getDiscount,
    applyCoupon,
    couponApplied,
    couponCode
  } = useApp();

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = () => {
    const success = applyCoupon(couponInput);
    if (success) {
      toast.success('Coupon applied successfully!');
    } else {
      toast.error('Invalid coupon code. Try FRESH20');
    }
  };

  const subtotal = getCartTotal();
  const discount = getDiscount();
  const deliveryFee = subtotal > 499 ? 0 : 49;
  const total = subtotal - discount + deliveryFee;

  if (cart.length === 0 && savedItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
            <button onClick={() => window.location.href = '#/'} aria-label="Go back">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold">My Cart</h1>
          </div>
          <Breadcrumb items={[{ label: 'Cart' }]} />
        </div>
        {/* Zero State — Z: Zero State principle */}
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className="w-28 h-28 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-14 h-14 text-green-400" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-2">Looks like you haven't added anything yet.</p>
          <p className="text-sm text-gray-400 mb-7">Browse our fresh produce, dairy, snacks and more!</p>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => window.location.href = '#/'}
            className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 shadow-md shadow-green-200"
          >
            Start Shopping →
          </motion.button>
          <div className="mt-4">
            <button onClick={() => window.location.href = '#/wishlist'} className="text-sm text-green-600 hover:underline">
              View Wishlist instead
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/'} aria-label="Go back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">My Cart ({cart.length} items)</h1>
        </div>
        <Breadcrumb items={[{ label: 'Cart' }]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="bg-white rounded-xl p-4 border border-gray-200 flex gap-4"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="text-xs text-gray-500 mb-0.5">{item.product.brand}</div>
                  <h3 className="font-medium mb-1">{item.product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.product.weight} · ₹{item.product.price} each</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-medium min-w-[30px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-lg font-semibold text-green-600">
                      ₹{item.product.price * item.quantity}
                    </div>
                  </div>

                  <div className="flex gap-3 mt-3">
                    <button
                      onClick={() => {
                        saveForLater(item.product.id);
                        toast.success('Moved to saved items');
                      }}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      Save for later
                    </button>
                    <button
                      onClick={() => {
                        removeFromCart(item.product.id);
                        toast.success('Removed from cart');
                      }}
                      className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            {savedItems.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold mb-4">Saved for Later ({savedItems.length})</h2>
                <div className="space-y-3">
                  {savedItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-white rounded-xl p-4 border border-gray-200 flex gap-4"
                    >
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium mb-1">{item.product.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">₹{item.product.price}</p>
                        <button
                          onClick={() => {
                            moveToCart(item.product.id);
                            toast.success('Moved to cart');
                          }}
                          className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1"
                        >
                          <MoveRight className="w-4 h-4" />
                          Move to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-gray-200 sticky top-24">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium">Apply Coupon</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    disabled={couponApplied}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={couponApplied}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      couponApplied
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    Apply
                  </button>
                </div>
                {couponApplied ? (
                  <p className="text-xs text-green-600 mt-2">✓ {couponCode} applied — 20% off!</p>
                ) : (
                  <p className="text-xs text-gray-400 mt-2">Try: FRESH20</p>
                )}
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Order Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Coupon Discount</span>
                      <span className="font-medium">-₹{discount}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>

                  <div className="border-t pt-3 flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span className="text-green-600">₹{total}</span>
                  </div>
                </div>

                {discount > 0 && (
                  <div className="mt-3 p-2 bg-green-50 rounded-lg text-xs text-green-700 text-center">
                    You saved ₹{discount} on this order!
                  </div>
                )}

                {subtotal < 499 && (
                  <p className="text-xs text-orange-600 mt-3 text-center">
                    Add ₹{499 - subtotal} more for free delivery
                  </p>
                )}

                <button
                  onClick={() => window.location.href = '#/checkout'}
                  className="w-full mt-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  Proceed to Checkout →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
