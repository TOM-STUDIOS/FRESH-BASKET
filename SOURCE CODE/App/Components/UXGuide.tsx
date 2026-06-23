import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, BookOpen, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface UXTerm {
  letter: string;
  term: string;
  definition: string;
  inApp: string;
  color: string;
  textColor: string;
  category: 'Research' | 'Visual' | 'Navigation' | 'Interaction' | 'Structure' | 'Strategy';
  icon: string;
}

const UX_TERMS: UXTerm[] = [
  {
    letter: 'A', term: 'Accessibility', category: 'Strategy',
    definition: 'Designing products usable by everyone, including people with disabilities.',
    inApp: 'All images have alt text, buttons have aria-labels, colors pass WCAG contrast ratios, and keyboard navigation works throughout FreshBasket.',
    color: 'bg-violet-500', textColor: 'text-violet-600', icon: '♿'
  },
  {
    letter: 'B', term: 'Breadcrumbs', category: 'Navigation',
    definition: 'Navigation that shows users their current location in a website/app.',
    inApp: 'Breadcrumb trails appear on Cart → Checkout → Order Success pages, letting you always know where you are in the purchase flow.',
    color: 'bg-blue-500', textColor: 'text-blue-600', icon: '🗺️'
  },
  {
    letter: 'C', term: 'CTA (Call To Action)', category: 'Visual',
    definition: 'A button or text that tells users what to do next (e.g., "Sign Up").',
    inApp: 'Bold green "Add to Cart", "Proceed to Checkout →", and "Shop Now →" buttons guide every step of the shopping journey.',
    color: 'bg-green-500', textColor: 'text-green-600', icon: '👆'
  },
  {
    letter: 'D', term: 'Design System', category: 'Strategy',
    definition: 'A collection of reusable components, colors, and guidelines.',
    inApp: 'FreshBasket uses a unified green (#16a34a) primary palette, consistent 8px spacing grid, reusable ProductCard, Modal, and Button components.',
    color: 'bg-emerald-500', textColor: 'text-emerald-600', icon: '🎨'
  },
  {
    letter: 'E', term: 'Empathy', category: 'Research',
    definition: "Understanding users' feelings and needs while designing.",
    inApp: 'Personalized greetings, loyalty points display, relevant product recommendations, and friendly empty states make every user feel understood.',
    color: 'bg-pink-500', textColor: 'text-pink-600', icon: '❤️'
  },
  {
    letter: 'F', term: 'Flow (User Flow)', category: 'Navigation',
    definition: 'The path a user takes to complete a task.',
    inApp: 'Browse → Add to Cart → Apply Coupon → Checkout → Select Address & Slot → Pay → Order Success → Track Order. Each step flows naturally to the next.',
    color: 'bg-cyan-500', textColor: 'text-cyan-600', icon: '🔀'
  },
  {
    letter: 'G', term: 'Grid System', category: 'Structure',
    definition: 'Layout structure that helps align elements properly.',
    inApp: 'Products use a responsive grid: 2 columns on mobile, 3 on tablet, 4–6 on desktop. Deal sections use consistent 6-column grids.',
    color: 'bg-gray-600', textColor: 'text-gray-600', icon: '⊞'
  },
  {
    letter: 'H', term: 'Heuristics', category: 'Strategy',
    definition: 'Usability principles used to evaluate a design.',
    inApp: 'Visibility of status (order tracking), error prevention (out-of-stock labels), consistency (same green for all CTAs), user control (remove from cart anytime).',
    color: 'bg-indigo-500', textColor: 'text-indigo-600', icon: '📐'
  },
  {
    letter: 'I', term: 'Information Architecture', category: 'Structure',
    definition: 'How content is organized and structured.',
    inApp: 'Products are grouped into 10 clear categories. The sitemap flows: Home → Category → Product Detail → Cart → Checkout → Orders.',
    color: 'bg-teal-500', textColor: 'text-teal-600', icon: '🏗️'
  },
  {
    letter: 'J', term: 'Journey Map', category: 'Research',
    definition: "A visual story of the user's experience step-by-step.",
    inApp: 'The Checkout stepper (Address → Delivery Slot → Payment) and Order Tracking progress bar visually map the user\'s complete journey.',
    color: 'bg-amber-500', textColor: 'text-amber-600', icon: '🗓️'
  },
  {
    letter: 'K', term: 'KPI (Key Performance Indicator)', category: 'Strategy',
    definition: 'Metrics used to measure design success.',
    inApp: 'Profile shows Orders count, Wishlist size, and Loyalty Points — key metrics that reflect user engagement and satisfaction.',
    color: 'bg-orange-500', textColor: 'text-orange-600', icon: '📊'
  },
  {
    letter: 'L', term: 'Low-Fidelity (Lo-fi)', category: 'Strategy',
    definition: 'Basic sketches or wireframes with minimal details.',
    inApp: 'Skeleton loaders show gray placeholder cards while products load — a lo-fi representation that prevents layout shift and signals progress.',
    color: 'bg-slate-500', textColor: 'text-slate-600', icon: '📝'
  },
  {
    letter: 'M', term: 'Microinteractions', category: 'Interaction',
    definition: 'Small animations or responses (like button click effects).',
    inApp: 'Add-to-cart bounce, wishlist heart fill, quantity counter slide, banner auto-scroll, deal countdown tick — every action has a satisfying response.',
    color: 'bg-purple-500', textColor: 'text-purple-600', icon: '✨'
  },
  {
    letter: 'N', term: 'Navigation', category: 'Navigation',
    definition: 'How users move through an app or website.',
    inApp: 'Sticky bottom nav (Home, Cart, Meals, Saved, Profile), sticky top bar with search, category pills, breadcrumbs on deep pages, and back arrows.',
    color: 'bg-blue-600', textColor: 'text-blue-600', icon: '🧭'
  },
  {
    letter: 'O', term: 'Onboarding', category: 'Interaction',
    definition: 'First-time user experience when they start using a product.',
    inApp: 'New users see a 4-step animated onboarding: Fresh Groceries → Smart Search → Live Tracking → Loyalty Rewards, with skip and Next CTAs.',
    color: 'bg-green-600', textColor: 'text-green-600', icon: '🚀'
  },
  {
    letter: 'P', term: 'Prototype', category: 'Strategy',
    definition: 'An interactive version of a design.',
    inApp: 'FreshBasket itself is a fully interactive prototype — every button, route, cart, and checkout flow is clickable and functional.',
    color: 'bg-rose-500', textColor: 'text-rose-600', icon: '🖱️'
  },
  {
    letter: 'Q', term: 'Qualitative Research', category: 'Research',
    definition: 'User feedback through interviews or observations.',
    inApp: 'Each product\'s Reviews tab shows real star ratings, written feedback, and "Helpful" votes — direct qualitative user research built into the UI.',
    color: 'bg-fuchsia-500', textColor: 'text-fuchsia-600', icon: '💬'
  },
  {
    letter: 'R', term: 'Responsive Design', category: 'Visual',
    definition: 'Design that works on all screen sizes.',
    inApp: 'Layouts shift from 2-col mobile → 3-col tablet → 5-col desktop. Nav collapses to bottom bar on small screens. All text is readable at every size.',
    color: 'bg-sky-500', textColor: 'text-sky-600', icon: '📱'
  },
  {
    letter: 'S', term: 'Sitemap', category: 'Structure',
    definition: 'A structure showing all pages/screens.',
    inApp: 'Home · Cart · Checkout · Order Success · Wishlist · Profile · Orders · Loyalty · Meal Planning · Subscription · Health Dashboard · UX Guide.',
    color: 'bg-zinc-600', textColor: 'text-zinc-600', icon: '🗂️'
  },
  {
    letter: 'T', term: 'Typography', category: 'Visual',
    definition: 'Style and appearance of text.',
    inApp: 'Clear type scale: product names in medium-weight, prices in bold, brand in xs muted, section headers in semi-bold. Consistent line-heights prevent cramping.',
    color: 'bg-stone-600', textColor: 'text-stone-600', icon: '🔤'
  },
  {
    letter: 'U', term: 'Usability', category: 'Strategy',
    definition: 'How easy and user-friendly a product is.',
    inApp: 'One-tap Add to Cart, inline quantity controls, auto coupon hint ("Try: FRESH20"), real-time search, and sticky headers keep the app frictionless.',
    color: 'bg-lime-600', textColor: 'text-lime-600', icon: '🎯'
  },
  {
    letter: 'V', term: 'Visual Hierarchy', category: 'Visual',
    definition: 'Arranging elements to guide user attention.',
    inApp: 'Price in large bold, discount badge in red, "Add" in green CTA, brand in small gray — size, weight and color direct eyes in the right order.',
    color: 'bg-yellow-500', textColor: 'text-yellow-600', icon: '👁️'
  },
  {
    letter: 'W', term: 'Wireframe', category: 'Strategy',
    definition: 'Basic layout of a screen without design details.',
    inApp: 'Skeleton card loaders act as in-situ wireframes — they preview the layout structure before real content arrives, reducing perceived load time.',
    color: 'bg-neutral-500', textColor: 'text-neutral-600', icon: '📋'
  },
  {
    letter: 'X', term: 'Experience (UX)', category: 'Research',
    definition: 'Overall feeling of the user while using a product.',
    inApp: 'Every interaction — from smooth banner transitions to confetti on Order Success — is crafted to make grocery shopping feel effortless and enjoyable.',
    color: 'bg-red-500', textColor: 'text-red-600', icon: '🌟'
  },
  {
    letter: 'Y', term: 'User Journey', category: 'Research',
    definition: 'Complete experience from start to end.',
    inApp: 'Login → Onboarding → Browse → Add to Cart → Checkout → Track Order → Rate Product → Earn Points → Redeem Rewards: a complete end-to-end journey.',
    color: 'bg-teal-600', textColor: 'text-teal-600', icon: '🛤️'
  },
  {
    letter: 'Z', term: 'Zero State', category: 'Interaction',
    definition: 'The screen when there is no data (empty state).',
    inApp: 'Empty cart shows a shopping bag icon + "Add products to get started". Empty wishlist shows a heart + friendly copy. Each zero state has a clear CTA.',
    color: 'bg-gray-400', textColor: 'text-gray-500', icon: '0️⃣'
  },
];

const CATEGORIES = ['All', 'Research', 'Visual', 'Navigation', 'Interaction', 'Structure', 'Strategy'] as const;
const CAT_COLORS: Record<string, string> = {
  Research: 'bg-pink-100 text-pink-700',
  Visual: 'bg-blue-100 text-blue-700',
  Navigation: 'bg-cyan-100 text-cyan-700',
  Interaction: 'bg-purple-100 text-purple-700',
  Structure: 'bg-amber-100 text-amber-700',
  Strategy: 'bg-green-100 text-green-700',
};

const UXGuide: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return UX_TERMS.filter(t => {
      const matchesSearch = !search ||
        t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.definition.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === 'All' || t.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 pt-4 pb-5">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => window.location.href = '#/'}
              className="p-2 bg-white/20 rounded-xl hover:bg-white/30 text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight">UI/UX Design Guide</h1>
              <p className="text-green-100 text-xs">26 principles applied in FreshBasket</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full">
              <BookOpen className="w-3.5 h-3.5 text-white" />
              <span className="text-white text-xs font-medium">A–Z</span>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search terms..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="bg-white/10 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-all ${
                  activeCategory === cat
                    ? 'bg-white text-green-700'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-4xl mx-auto px-4 pt-4 pb-2">
        <p className="text-xs text-gray-500">
          Showing <span className="font-semibold text-green-600">{filtered.length}</span> of 26 terms
        </p>
      </div>

      {/* Terms Grid */}
      <div className="max-w-4xl mx-auto px-4 space-y-3">
        <AnimatePresence>
          {filtered.map((term, idx) => {
            const isOpen = expanded === term.letter;
            return (
              <motion.div
                key={term.letter}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.02 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : term.letter)}
                  className="w-full p-4 flex items-center gap-4 text-left"
                >
                  {/* Letter Badge */}
                  <div className={`${term.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <span className="text-white font-black text-xl">{term.letter}</span>
                  </div>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className="font-semibold text-gray-900">{term.term}</span>
                      <span className="text-lg">{term.icon}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[term.category]}`}>
                        {term.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-1">{term.definition}</p>
                  </div>

                  {/* Chevron */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-400 flex-shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 border-t border-gray-50">
                        <div className="pt-4 grid md:grid-cols-2 gap-4">
                          {/* Definition */}
                          <div className="bg-gray-50 rounded-xl p-4">
                            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                              Definition
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">{term.definition}</p>
                          </div>

                          {/* In FreshBasket */}
                          <div className={`rounded-xl p-4`} style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)' }}>
                            <div className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                              <ExternalLink className="w-3 h-3" />
                              Applied in FreshBasket
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">{term.inApp}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-gray-500 font-medium">No terms match "{search}"</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="mt-3 text-green-600 text-sm hover:underline">
              Clear search
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-4xl mx-auto px-4 pt-6 pb-2 text-center">
        <p className="text-xs text-gray-400">
          All 26 UI/UX principles from A–Z are actively implemented in FreshBasket's design.
        </p>
      </div>
    </div>
  );
};

export default UXGuide;
