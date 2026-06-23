import React, { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { AppProvider, useApp } from './context/AppContext';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import Onboarding from './components/Onboarding';
import HomeNew from './components/HomeNew';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Wishlist from './components/Wishlist';
import Profile from './components/Profile';
import Orders from './components/Orders';
import OrderSuccess from './components/OrderSuccess';
import LoyaltyRewards from './components/LoyaltyRewards';
import MealPlanning from './components/MealPlanning';
import Subscription from './components/Subscription';
import HealthDashboard from './components/HealthDashboard';
import UXGuide from './components/UXGuide';
import BottomNav from './components/BottomNav';

const ONBOARDING_KEY = 'fb_onboarding_done';

const PATHS_WITH_BOTTOM_NAV = [
  '/', '/cart', '/wishlist', '/profile', '/meal-planning',
  '/loyalty', '/subscription', '/health', '/ux-guide'
];

function AppContent() {
  const { isAuthenticated, login } = useApp();
  const [showSignup, setShowSignup] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (email: string, name: string) => {
    login(email, name);
    const alreadySeen = localStorage.getItem(ONBOARDING_KEY);
    if (!alreadySeen) {
      setShowOnboarding(true);
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem(ONBOARDING_KEY, '1');
    setShowOnboarding(false);
  };

  // Not authenticated — show auth screens
  if (!isAuthenticated) {
    return showSignup ? (
      <Signup onSignup={handleLogin} onSwitchToLogin={() => setShowSignup(false)} />
    ) : (
      <Login onLogin={handleLogin} onSwitchToSignup={() => setShowSignup(true)} />
    );
  }

  // First-time user — show onboarding (O - Onboarding)
  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const path = route.replace('#', '') || '/';
  const [basePath, ...params] = path.split('/').filter(Boolean);
  const showNav = PATHS_WITH_BOTTOM_NAV.includes(path);

  const content = (() => {
    if (path === '/' || path === '') return <HomeNew />;
    if (path === '/cart') return <Cart />;
    if (path === '/checkout') return <Checkout />;
    if (path === '/wishlist') return <Wishlist />;
    if (path === '/profile') return <Profile />;
    if (path === '/orders') return <Orders />;
    if (path === '/loyalty') return <LoyaltyRewards />;
    if (path === '/meal-planning') return <MealPlanning />;
    if (path === '/subscription') return <Subscription />;
    if (path === '/health') return <HealthDashboard />;
    if (path === '/ux-guide') return <UXGuide />;
    if (basePath === 'order-success' && params.length > 0) return <OrderSuccess orderId={params[0]} />;
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-gray-600 mb-6">Page not found</p>
          <button
            onClick={() => window.location.href = '#/'}
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  })();

  return (
    <>
      {content}
      {showNav && <BottomNav currentPath={path} />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="size-full bg-gray-50">
        <AppContent />
        <Toaster position="top-center" richColors />
      </div>
    </AppProvider>
  );
}
