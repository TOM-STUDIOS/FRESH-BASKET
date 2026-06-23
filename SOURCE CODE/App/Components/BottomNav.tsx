import React from 'react';
import { Home, ShoppingCart, Heart, User, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '@mui/material';
import { useApp } from '../context/AppContext';

interface BottomNavProps {
  currentPath: string;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentPath }) => {
  const { cart, wishlist } = useApp();
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const tabs = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/cart', icon: ShoppingCart, label: 'Cart', badge: cartCount },
    { path: '/meal-planning', icon: UtensilsCrossed, label: 'Meals' },
    { path: '/wishlist', icon: Heart, label: 'Saved', badge: wishlist.size },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const isActive = currentPath === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.path}
              onClick={() => window.location.href = `#${tab.path}`}
              className="flex flex-col items-center gap-0.5 px-3 py-1 relative"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-green-600 rounded-full"
                />
              )}
              {tab.badge !== undefined && tab.badge > 0 ? (
                <Badge badgeContent={tab.badge} color={tab.path === '/cart' ? 'primary' : 'error'} max={9}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-500'}`} />
                </Badge>
              ) : (
                <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-500'}`} />
              )}
              <span className={`text-[10px] font-medium ${isActive ? 'text-green-600' : 'text-gray-500'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
