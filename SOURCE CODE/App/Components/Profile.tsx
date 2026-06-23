import React, { useState } from 'react';
import {
  ArrowLeft, Package, Heart, MapPin, CreditCard, LogOut,
  ChevronRight, Gift, Utensils, RefreshCw, Shield, Bell,
  Edit3, Plus, Trash2, Check, BookOpen
} from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const { user, orders, wishlist, addresses, addAddress, deleteAddress, logout } = useApp();
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({ label: 'Home', street: '', city: '', pincode: '' });

  const handleLogout = () => {
    logout();
    toast.success('Signed out successfully');
  };

  const handleAddAddress = () => {
    if (!newAddr.street || !newAddr.city || !newAddr.pincode) {
      toast.error('Please fill all fields');
      return;
    }
    addAddress({
      id: Date.now().toString(),
      label: newAddr.label,
      street: newAddr.street,
      city: newAddr.city,
      pincode: newAddr.pincode,
      isDefault: addresses.length === 0
    });
    setNewAddr({ label: 'Home', street: '', city: '', pincode: '' });
    setShowAddAddress(false);
    toast.success('Address added');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const loyaltyPoints = Math.floor(totalSpent / 10) + 240;

  const menuItems = [
    { icon: Package, label: 'Order History', badge: orders.length, href: '#/orders', color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Heart, label: 'Wishlist', badge: wishlist.size, href: '#/wishlist', color: 'text-red-600', bg: 'bg-red-50' },
    { icon: Gift, label: 'Loyalty Rewards', badge: loyaltyPoints, href: '#/loyalty', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { icon: Utensils, label: 'Meal Planning', href: '#/meal-planning', color: 'text-green-600', bg: 'bg-green-50' },
    { icon: RefreshCw, label: 'Subscriptions', href: '#/subscription', color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: Shield, label: 'Privacy & Security', href: '#/profile', color: 'text-gray-600', bg: 'bg-gray-50' },
    { icon: Bell, label: 'Notifications', href: '#/profile', color: 'text-orange-600', bg: 'bg-orange-50' },
    { icon: BookOpen, label: 'UI/UX Design Guide', href: '#/ux-guide', color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/'}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">My Account</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* User Card */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-2xl font-bold">
              {initials}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user?.name || 'User'}</h2>
              <p className="text-green-100 text-sm">{user?.email || ''}</p>
            </div>
            <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Orders', value: orders.length, color: 'text-blue-600' },
            { label: 'Saved', value: wishlist.size, color: 'text-red-600' },
            { label: 'Points', value: loyaltyPoints, color: 'text-yellow-600' }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-4 text-center border border-gray-100">
              <div className={`text-2xl font-bold ${stat.color} mb-0.5`}>{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => window.location.href = item.href}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${item.bg} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">
                      {item.badge}
                    </span>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            );
          })}
        </div>

        {/* Addresses */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-600" />
              <span className="font-semibold">Saved Addresses</span>
            </div>
            <button
              onClick={() => setShowAddAddress(!showAddAddress)}
              className="text-green-600 text-sm flex items-center gap-1 hover:text-green-700"
            >
              <Plus className="w-4 h-4" />
              Add New
            </button>
          </div>

          {showAddAddress && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="p-4 border-b bg-gray-50"
            >
              <div className="space-y-3">
                <div className="flex gap-2">
                  {['Home', 'Work', 'Other'].map(l => (
                    <button
                      key={l}
                      onClick={() => setNewAddr(a => ({ ...a, label: l }))}
                      className={`px-3 py-1.5 text-sm rounded-lg border ${newAddr.label === l ? 'bg-green-600 text-white border-green-600' : 'border-gray-300 text-gray-600'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <input
                  placeholder="Street address"
                  value={newAddr.street}
                  onChange={e => setNewAddr(a => ({ ...a, street: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="City"
                    value={newAddr.city}
                    onChange={e => setNewAddr(a => ({ ...a, city: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    placeholder="Pincode"
                    value={newAddr.pincode}
                    onChange={e => setNewAddr(a => ({ ...a, pincode: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div className="flex gap-2">
                  <button onClick={handleAddAddress} className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-1">
                    <Check className="w-4 h-4" /> Save
                  </button>
                  <button onClick={() => setShowAddAddress(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {addresses.map((addr) => (
            <div key={addr.id} className="p-4 border-b last:border-b-0 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">{addr.label}</span>
                  {addr.isDefault && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Default</span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{addr.street}</p>
                <p className="text-sm text-gray-600">{addr.city} — {addr.pincode}</p>
              </div>
              <button
                onClick={() => deleteAddress(addr.id)}
                className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Payment */}
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-gray-600" />
              <span className="font-semibold">Payment Methods</span>
            </div>
          </div>
          {[
            { label: 'UPI · PhonePe', icon: '📱' },
            { label: 'Visa •••• 4321', icon: '💳' },
          ].map((pm, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5 border-t">
              <span className="text-xl">{pm.icon}</span>
              <span className="text-sm text-gray-700">{pm.label}</span>
              <span className="ml-auto text-xs text-green-600">Active</span>
            </div>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full py-3 border-2 border-red-300 text-red-600 rounded-xl font-medium hover:bg-red-50 flex items-center justify-center gap-2 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Profile;
