import React, { useState } from 'react';
import { ArrowLeft, Plus, Pause, Play, Trash2, Package, Calendar, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/productsWithImages';
import { toast } from 'sonner';

const POPULAR_SUBSCRIBE = [1, 5, 8, 11, 14, 2];

const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Every Day', saving: '15%', icon: '☀️' },
  { value: 'weekly', label: 'Every Week', saving: '10%', icon: '📅' },
  { value: 'biweekly', label: 'Every 2 Weeks', saving: '8%', icon: '🗓️' },
  { value: 'monthly', label: 'Every Month', saving: '5%', icon: '📆' },
] as const;

const Subscription: React.FC = () => {
  const { subscriptions, addSubscription, cancelSubscription, toggleSubscription } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedFrequency, setSelectedFrequency] = useState<'daily' | 'weekly' | 'biweekly' | 'monthly'>('weekly');
  const [quantity, setQuantity] = useState(1);

  const popularProducts = POPULAR_SUBSCRIBE.map(id => PRODUCTS.find(p => p.id === id)!).filter(Boolean);
  const selectedProd = selectedProduct ? PRODUCTS.find(p => p.id === selectedProduct) : null;

  const handleAdd = () => {
    if (!selectedProd) return;
    addSubscription(selectedProd, selectedFrequency, quantity);
    setShowAddModal(false);
    setSelectedProduct(null);
    setQuantity(1);
    toast.success(`Subscribed to ${selectedProd.name}!`);
  };

  const freqLabel: Record<string, string> = {
    daily: 'Daily', weekly: 'Weekly', biweekly: 'Bi-weekly', monthly: 'Monthly'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 pt-4 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => window.location.href = '#/'} className="p-2 bg-white/20 rounded-lg hover:bg-white/30">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Auto-Reorder & Subscribe</h1>
              <p className="text-purple-200 text-sm">Never run out of essentials again</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Active Subs', value: subscriptions.filter(s => s.active).length, icon: '🔄' },
              { label: 'Total Saved', value: '₹' + subscriptions.reduce((acc, s) => acc + Math.round(s.product.price * s.quantity * s.savedPercent / 100), 0), icon: '💰' },
              { label: 'Next Delivery', value: subscriptions.length > 0 ? subscriptions.sort((a, b) => a.nextDelivery.localeCompare(b.nextDelivery))[0].nextDelivery : 'None', icon: '📦' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/20 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{stat.icon}</div>
                <div className="font-bold text-lg">{stat.value}</div>
                <div className="text-xs text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-4 pb-8">
        {/* Benefits */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6 shadow-sm">
          <h3 className="font-semibold mb-3">Why Subscribe?</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: '💸', title: 'Save up to 15%', sub: 'vs regular price' },
              { icon: '📦', title: 'Free Delivery', sub: 'On all subscriptions' },
              { icon: '⏸️', title: 'Pause Anytime', sub: 'No commitments' },
              { icon: '🔔', title: 'Reminders', sub: 'Before each delivery' },
            ].map((b, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl mb-1">{b.icon}</div>
                <div className="text-sm font-semibold">{b.title}</div>
                <div className="text-xs text-gray-500">{b.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">My Subscriptions ({subscriptions.length})</h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700"
          >
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>

        {subscriptions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center mb-6">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No active subscriptions</h3>
            <p className="text-gray-500 text-sm mb-4">Subscribe to your favorites and save up to 15%</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700"
            >
              Start Subscribing
            </button>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            {subscriptions.map(sub => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white rounded-xl border p-4 shadow-sm ${!sub.active ? 'opacity-70 border-gray-200' : 'border-purple-200'}`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={sub.product.images[0]}
                    alt={sub.product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{sub.product.name}</div>
                    <div className="text-xs text-gray-500">{sub.product.weight} × {sub.quantity}</div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                        {freqLabel[sub.frequency]}
                      </span>
                      <span className="text-xs text-green-600 font-medium">Save {sub.savedPercent}%</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      Next: {new Date(sub.nextDelivery).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="font-bold text-purple-600">₹{Math.round(sub.product.price * sub.quantity * (1 - sub.savedPercent / 100))}</div>
                    <div className="text-xs text-gray-400 line-through">₹{sub.product.price * sub.quantity}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { toggleSubscription(sub.id); toast.success(sub.active ? 'Subscription paused' : 'Subscription resumed'); }}
                        className={`p-1.5 rounded-lg ${sub.active ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}
                      >
                        {sub.active ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => { cancelSubscription(sub.id); toast.success('Subscription cancelled'); }}
                        className="p-1.5 rounded-lg bg-red-100 text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Popular to Subscribe */}
        <h2 className="text-lg font-bold mb-4">Popular Subscriptions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {popularProducts.map(product => (
            <motion.div
              key={product.id}
              whileHover={{ y: -2 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
            >
              <div className="relative h-32">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  Save 10-15%
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{product.weight}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800">₹{product.price}</span>
                  <button
                    onClick={() => { setSelectedProduct(product.id); setShowAddModal(true); }}
                    className="px-3 py-1.5 bg-purple-600 text-white text-xs rounded-lg font-medium hover:bg-purple-700"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Subscription Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50 p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setShowAddModal(false); }}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold">New Subscription</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
              </div>

              {/* Product Selection */}
              <div className="mb-5">
                <label className="text-sm font-medium text-gray-700 mb-2 block">Choose Product</label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {popularProducts.map(product => (
                    <button
                      key={product.id}
                      onClick={() => setSelectedProduct(product.id)}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                        selectedProduct === product.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{product.name}</div>
                        <div className="text-xs text-gray-500">₹{product.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div className="mb-5">
                <label className="text-sm font-medium text-gray-700 mb-2 block">Delivery Frequency</label>
                <div className="grid grid-cols-2 gap-2">
                  {FREQUENCY_OPTIONS.map(freq => (
                    <button
                      key={freq.value}
                      onClick={() => setSelectedFrequency(freq.value)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedFrequency === freq.value ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="text-xl mb-1">{freq.icon}</div>
                      <div className="text-sm font-medium">{freq.label}</div>
                      <div className="text-xs text-green-600 font-medium">Save {freq.saving}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 mb-2 block">Quantity</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50">-</button>
                  <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50">+</button>
                </div>
              </div>

              {selectedProd && (
                <div className="bg-purple-50 rounded-xl p-4 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Regular price</span>
                    <span className="line-through text-gray-400">₹{selectedProd.price * quantity}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold mt-1">
                    <span className="text-purple-700">Subscription price</span>
                    <span className="text-purple-700">
                      ₹{Math.round(selectedProd.price * quantity * (1 - (FREQUENCY_OPTIONS.find(f => f.value === selectedFrequency)?.saving.replace('%', '') as unknown as number || 10) / 100))}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={handleAdd}
                disabled={!selectedProduct}
                className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {selectedProduct ? 'Confirm Subscription' : 'Select a product first'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Subscription;
