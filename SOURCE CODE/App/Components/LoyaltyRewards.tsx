import React, { useState } from 'react';
import { ArrowLeft, Award, Gift, Star, Zap, ChevronRight, Check, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp, LOYALTY_TIERS } from '../context/AppContext';

const REWARDS_CATALOG = [
  { id: 'r1', title: '₹50 Off Coupon', points: 100, icon: '🎟️', category: 'Discount', available: true },
  { id: 'r2', title: 'Free Delivery (1 Order)', points: 150, icon: '🚚', category: 'Delivery', available: true },
  { id: 'r3', title: '₹100 Off Coupon', points: 200, icon: '💸', category: 'Discount', available: true },
  { id: 'r4', title: 'Premium Fruit Box', points: 500, icon: '🍎', category: 'Products', available: true },
  { id: 'r5', title: '1 Month Free Delivery', points: 600, icon: '⚡', category: 'Delivery', available: false },
  { id: 'r6', title: 'Dietitian Consultation', points: 800, icon: '👨‍⚕️', category: 'Services', available: false },
  { id: 'r7', title: 'Mystery Surprise Box', points: 1000, icon: '🎁', category: 'Products', available: false },
  { id: 'r8', title: '₹500 Shopping Voucher', points: 1200, icon: '💳', category: 'Discount', available: false },
];

const HISTORY = [
  { date: '2026-06-14', desc: 'Order #FB123456', points: +45, type: 'earned' },
  { date: '2026-06-10', desc: 'Order #FB987654', points: +82, type: 'earned' },
  { date: '2026-06-08', desc: 'Redeemed: ₹50 Off Coupon', points: -100, type: 'redeemed' },
  { date: '2026-06-05', desc: 'Referral Bonus — Arjun S.', points: +50, type: 'earned' },
  { date: '2026-06-01', desc: 'Order #FB555888', points: +73, type: 'earned' },
  { date: '2026-05-28', desc: 'Welcome Bonus', points: +200, type: 'earned' },
];

const LoyaltyRewards: React.FC = () => {
  const { loyaltyPoints, getCurrentTier, getNextTier, addLoyaltyPoints } = useApp();
  const [activeTab, setActiveTab] = useState<'rewards' | 'tiers' | 'history'>('rewards');
  const [redeemedIds, setRedeemedIds] = useState<Set<string>>(new Set());
  const [filterCategory, setFilterCategory] = useState('All');

  const currentTier = getCurrentTier();
  const nextTier = getNextTier();
  const progressToNext = nextTier
    ? ((loyaltyPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100
    : 100;
  const pointsToNext = nextTier ? nextTier.minPoints - loyaltyPoints : 0;

  const categories = ['All', 'Discount', 'Delivery', 'Products', 'Services'];
  const filteredRewards = filterCategory === 'All'
    ? REWARDS_CATALOG
    : REWARDS_CATALOG.filter(r => r.category === filterCategory);

  const handleRedeem = (reward: typeof REWARDS_CATALOG[0]) => {
    if (loyaltyPoints >= reward.points && !redeemedIds.has(reward.id)) {
      addLoyaltyPoints(-reward.points);
      setRedeemedIds(prev => new Set([...prev, reward.id]));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 pt-4 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => window.location.href = '#/'} className="p-2 bg-white/20 rounded-lg hover:bg-white/30">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold">Loyalty Rewards</h1>
          </div>

          {/* Points Card */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-amber-100 text-sm">Your Points Balance</p>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-bold">{loyaltyPoints}</span>
                  <span className="text-amber-200 mb-1">pts</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl mb-1">{currentTier.icon}</div>
                <div className="bg-white/30 px-3 py-1 rounded-full text-sm font-bold">{currentTier.name} Member</div>
              </div>
            </div>

            {nextTier && (
              <div>
                <div className="flex justify-between text-xs text-amber-100 mb-1">
                  <span>{currentTier.name}</span>
                  <span>{pointsToNext} pts to {nextTier.name} {nextTier.icon}</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progressToNext, 100)}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-4">
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-md mb-6 p-1 flex gap-1">
          {(['rewards', 'tiers', 'history'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${
                activeTab === tab ? 'bg-amber-500 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab === 'rewards' ? '🎁 Rewards' : tab === 'tiers' ? '🏆 Tiers' : '📋 History'}
            </button>
          ))}
        </div>

        {/* Rewards Catalog */}
        {activeTab === 'rewards' && (
          <div className="space-y-4">
            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    filterCategory === cat ? 'bg-amber-500 text-white' : 'bg-white text-gray-600 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8">
              {filteredRewards.map(reward => {
                const canRedeem = loyaltyPoints >= reward.points;
                const redeemed = redeemedIds.has(reward.id);
                return (
                  <motion.div
                    key={reward.id}
                    whileHover={{ y: -2 }}
                    className={`bg-white rounded-xl border p-4 flex items-center justify-between shadow-sm ${
                      redeemed ? 'border-green-300 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                        redeemed ? 'bg-green-100' : canRedeem ? 'bg-amber-50' : 'bg-gray-100'
                      }`}>
                        {redeemed ? '✅' : reward.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{reward.title}</div>
                        <div className="text-xs text-gray-500">{reward.category}</div>
                        <div className={`flex items-center gap-1 mt-1 text-xs font-semibold ${
                          canRedeem ? 'text-amber-600' : 'text-gray-400'
                        }`}>
                          <Star className="w-3 h-3 fill-current" />
                          {reward.points} points
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRedeem(reward)}
                      disabled={!canRedeem || redeemed}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        redeemed
                          ? 'bg-green-500 text-white cursor-default'
                          : canRedeem
                          ? 'bg-amber-500 text-white hover:bg-amber-600'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {redeemed ? <Check className="w-4 h-4" /> : canRedeem ? 'Redeem' : <Lock className="w-4 h-4" />}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tiers */}
        {activeTab === 'tiers' && (
          <div className="space-y-4 pb-8">
            {LOYALTY_TIERS.map((tier, idx) => {
              const isActive = tier.name === currentTier.name;
              const isAchieved = loyaltyPoints >= tier.minPoints;
              return (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`bg-white rounded-xl border-2 p-5 ${
                    isActive ? 'border-amber-400 shadow-lg' : isAchieved ? 'border-green-200' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{tier.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-lg">{tier.name}</h3>
                          {isActive && <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full font-medium">Current</span>}
                          {isAchieved && !isActive && <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Achieved ✓</span>}
                        </div>
                        <p className="text-sm text-gray-500">{tier.minPoints}+ points required</p>
                      </div>
                    </div>
                    {!isAchieved && (
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-500">{tier.minPoints - loyaltyPoints} pts needed</div>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {tier.benefits.map((benefit, i) => (
                      <div key={i} className={`flex items-center gap-2 text-sm ${isAchieved ? 'text-gray-700' : 'text-gray-400'}`}>
                        <Check className={`w-4 h-4 ${isAchieved ? 'text-green-500' : 'text-gray-300'}`} />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* History */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-8">
            {HISTORY.map((entry, idx) => (
              <div key={idx} className={`flex items-center justify-between p-4 ${idx < HISTORY.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    entry.type === 'earned' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {entry.type === 'earned' ? <Zap className="w-4 h-4 text-green-600" /> : <Gift className="w-4 h-4 text-red-600" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{entry.desc}</p>
                    <p className="text-xs text-gray-500">{new Date(entry.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
                <span className={`font-bold text-sm ${entry.points > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {entry.points > 0 ? '+' : ''}{entry.points} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LoyaltyRewards;
