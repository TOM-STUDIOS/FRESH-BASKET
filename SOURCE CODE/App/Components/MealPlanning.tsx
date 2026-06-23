import React, { useState } from 'react';
import { ArrowLeft, ChefHat, Plus, ShoppingCart, Leaf, Clock, Users, Star, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/productsWithImages';
import { toast } from 'sonner';

interface Recipe {
  id: number;
  name: string;
  cuisine: string;
  prepTime: string;
  servings: number;
  calories: number;
  rating: number;
  image: string;
  tags: string[];
  ingredients: { name: string; productId?: number; amount: string }[];
  steps: string[];
  dietaryInfo: string[];
}

const RECIPES: Recipe[] = [
  {
    id: 1,
    name: 'Masala Oats Bowl',
    cuisine: 'Indian',
    prepTime: '15 min',
    servings: 2,
    calories: 320,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=400&h=300&fit=crop&auto=format',
    tags: ['Breakfast', 'Healthy', 'Vegetarian'],
    dietaryInfo: ['Vegan', 'Gluten-Free'],
    ingredients: [
      { name: 'Rolled Oats', amount: '1 cup', productId: 5 },
      { name: 'Tomatoes', amount: '2 medium', productId: 3 },
      { name: 'Spinach', amount: '1 cup', productId: 8 },
      { name: 'Turmeric', amount: '1 tsp' },
      { name: 'Salt & Pepper', amount: 'to taste' },
    ],
    steps: [
      'Boil water and add oats, cook for 5 minutes.',
      'In a pan, heat oil and sauté chopped tomatoes with turmeric.',
      'Add spinach and cook for 2 minutes.',
      'Mix oats with the vegetable mixture.',
      'Season with salt and pepper. Serve hot.',
    ],
  },
  {
    id: 2,
    name: 'Tropical Fruit Smoothie Bowl',
    cuisine: 'Global',
    prepTime: '10 min',
    servings: 1,
    calories: 285,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&h=300&fit=crop&auto=format',
    tags: ['Breakfast', 'Smoothie', 'Raw'],
    dietaryInfo: ['Vegan', 'Raw', 'Dairy-Free'],
    ingredients: [
      { name: 'Bananas', amount: '2 ripe', productId: 1 },
      { name: 'Mango', amount: '1 cup', productId: 2 },
      { name: 'Strawberries', amount: '½ cup', productId: 4 },
      { name: 'Coconut Milk', amount: '¼ cup' },
      { name: 'Granola', amount: '2 tbsp' },
    ],
    steps: [
      'Blend frozen banana and mango with coconut milk until smooth.',
      'Pour into a bowl.',
      'Top with sliced strawberries and granola.',
      'Drizzle honey if desired. Serve immediately.',
    ],
  },
  {
    id: 3,
    name: 'Paneer Tikka Salad',
    cuisine: 'Indian Fusion',
    prepTime: '25 min',
    servings: 2,
    calories: 410,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format',
    tags: ['Lunch', 'High Protein', 'Vegetarian'],
    dietaryInfo: ['Vegetarian', 'Gluten-Free'],
    ingredients: [
      { name: 'Cherry Tomatoes', amount: '1 cup', productId: 3 },
      { name: 'Spinach', amount: '2 cups', productId: 8 },
      { name: 'Bell Peppers', amount: '2 mixed' },
      { name: 'Paneer', amount: '200g' },
      { name: 'Tikka Masala', amount: '2 tbsp' },
    ],
    steps: [
      'Marinate paneer cubes in tikka masala for 15 minutes.',
      'Grill or air-fry paneer until charred.',
      'Toss spinach, cherry tomatoes, and sliced bell peppers.',
      'Top with paneer tikka.',
      'Drizzle lemon juice and serve.',
    ],
  },
  {
    id: 4,
    name: 'Apple Cinnamon Overnight Oats',
    cuisine: 'Western',
    prepTime: '5 min + overnight',
    servings: 1,
    calories: 350,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400&h=300&fit=crop&auto=format',
    tags: ['Breakfast', 'Meal Prep', 'Healthy'],
    dietaryInfo: ['Vegetarian', 'High Fiber'],
    ingredients: [
      { name: 'Apples', amount: '1 medium', productId: 6 },
      { name: 'Rolled Oats', amount: '½ cup', productId: 5 },
      { name: 'Milk / Almond Milk', amount: '¾ cup' },
      { name: 'Chia Seeds', amount: '1 tbsp' },
      { name: 'Cinnamon', amount: '½ tsp' },
    ],
    steps: [
      'Mix oats, chia seeds, and cinnamon in a jar.',
      'Pour in milk and stir well.',
      'Refrigerate overnight.',
      'Top with diced apple and a drizzle of honey.',
      'Enjoy cold or warm in the morning.',
    ],
  },
  {
    id: 5,
    name: 'Avocado Toast with Berries',
    cuisine: 'Western',
    prepTime: '10 min',
    servings: 2,
    calories: 380,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&h=300&fit=crop&auto=format',
    tags: ['Breakfast', 'Trendy', 'Healthy Fats'],
    dietaryInfo: ['Vegan', 'Dairy-Free'],
    ingredients: [
      { name: 'Strawberries', amount: 'handful', productId: 4 },
      { name: 'Avocado', amount: '1 ripe' },
      { name: 'Sourdough Bread', amount: '2 slices' },
      { name: 'Red Chili Flakes', amount: 'pinch' },
      { name: 'Lemon', amount: '½' },
    ],
    steps: [
      'Toast bread until golden and crispy.',
      'Mash avocado with lemon juice and salt.',
      'Spread on toast generously.',
      'Top with sliced strawberries and chili flakes.',
      'Serve immediately.',
    ],
  },
  {
    id: 6,
    name: 'Green Detox Smoothie',
    cuisine: 'Global',
    prepTime: '5 min',
    servings: 1,
    calories: 180,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop&auto=format',
    tags: ['Snack', 'Detox', 'Vegan'],
    dietaryInfo: ['Vegan', 'Raw', 'Detox'],
    ingredients: [
      { name: 'Spinach', amount: '2 cups', productId: 8 },
      { name: 'Bananas', amount: '1', productId: 1 },
      { name: 'Mango', amount: '½ cup', productId: 2 },
      { name: 'Ginger', amount: '1 tsp' },
      { name: 'Water / Coconut Water', amount: '1 cup' },
    ],
    steps: [
      'Add all ingredients to a blender.',
      'Blend on high for 60 seconds until smooth.',
      'Adjust sweetness with honey if desired.',
      'Pour into a glass and drink immediately.',
    ],
  },
];

const DIETARY_TAGS = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'High Protein', 'Low Carb', 'Raw'];

const MealPlanning: React.FC = () => {
  const { addToCart, cart, PRODUCTS: _ } = useApp() as any;
  const { addToCart: addToCartFn } = useApp();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [activeDietaryFilter, setActiveDietaryFilter] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'recipes' | 'planner'>('recipes');
  const [weekPlan, setWeekPlan] = useState<Record<string, Record<string, string>>>({
    Mon: {}, Tue: {}, Wed: {}, Thu: {}, Fri: {}, Sat: {}, Sun: {}
  });

  const filteredRecipes = RECIPES.filter(r =>
    activeDietaryFilter.length === 0 ||
    activeDietaryFilter.every(f => r.dietaryInfo.includes(f))
  );

  const addIngredientsToCart = (recipe: Recipe) => {
    let added = 0;
    recipe.ingredients.forEach(ing => {
      if (ing.productId) {
        const product = PRODUCTS.find(p => p.id === ing.productId);
        if (product) {
          addToCartFn(product);
          added++;
        }
      }
    });
    toast.success(`Added ${added} ingredient${added !== 1 ? 's' : ''} to cart!`);
  };

  const assignMeal = (day: string, mealType: string, recipeName: string) => {
    setWeekPlan(prev => ({
      ...prev,
      [day]: { ...prev[day], [mealType]: recipeName }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/'} className="p-1 rounded-lg hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-semibold">Meal Planning & Recipes</h1>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 pb-3 flex gap-1">
          {(['recipes', 'planner'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                activeTab === tab
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'recipes' ? '🍳 Recipes' : '📅 Weekly Planner'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'recipes' && (
          <>
            {/* Dietary Filters */}
            <div className="flex gap-2 flex-wrap mb-6">
              {DIETARY_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveDietaryFilter(prev =>
                    prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                  )}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    activeDietaryFilter.includes(tag)
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-green-500'
                  }`}
                >
                  <Leaf className="w-3 h-3" />
                  {tag}
                </button>
              ))}
            </div>

            {/* Recipe Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map(recipe => (
                <motion.div
                  key={recipe.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedRecipe(recipe)}
                >
                  <div className="relative h-48 bg-gray-100">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                      {recipe.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-green-600 text-white text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 rounded-lg px-2 py-1 flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-medium">{recipe.rating}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{recipe.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{recipe.cuisine}</p>

                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{recipe.prepTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{recipe.servings} servings</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>🔥</span>
                        <span>{recipe.calories} kcal</span>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap mb-4">
                      {recipe.dietaryInfo.map(d => (
                        <span key={d} className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">
                          {d}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addIngredientsToCart(recipe);
                      }}
                      className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add Ingredients to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'planner' && (
          <div>
            <div className="mb-4 p-4 bg-green-50 rounded-xl border border-green-200">
              <p className="text-sm text-green-700">
                <span className="font-semibold">🗓️ Weekly Meal Planner</span> — Drag recipes or click to assign meals for each day.
                Add all week's ingredients to cart at once!
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="p-3 text-left text-sm font-medium text-gray-600 w-24">Day</th>
                    {['Breakfast', 'Lunch', 'Dinner'].map(meal => (
                      <th key={meal} className="p-3 text-left text-sm font-medium text-gray-600">
                        {meal === 'Breakfast' ? '🌅' : meal === 'Lunch' ? '☀️' : '🌙'} {meal}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(weekPlan).map(day => (
                    <tr key={day} className="border-t border-gray-100">
                      <td className="p-3 font-semibold text-gray-700">{day}</td>
                      {['Breakfast', 'Lunch', 'Dinner'].map(meal => (
                        <td key={meal} className="p-2">
                          <select
                            value={weekPlan[day]?.[meal] || ''}
                            onChange={(e) => assignMeal(day, meal, e.target.value)}
                            className="w-full px-2 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                          >
                            <option value="">Select recipe...</option>
                            {RECIPES.map(r => (
                              <option key={r.id} value={r.name}>{r.name}</option>
                            ))}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  const planned = Object.values(weekPlan).flatMap(meals => Object.values(meals)).filter(Boolean);
                  if (planned.length === 0) {
                    toast.error('No meals planned yet!');
                    return;
                  }
                  let total = 0;
                  planned.forEach(recipeName => {
                    const recipe = RECIPES.find(r => r.name === recipeName);
                    if (recipe) {
                      recipe.ingredients.forEach(ing => {
                        if (ing.productId) {
                          const product = PRODUCTS.find(p => p.id === ing.productId);
                          if (product) { addToCartFn(product); total++; }
                        }
                      });
                    }
                  });
                  toast.success(`Added ${total} ingredients for your week's meal plan!`);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700"
              >
                <ShoppingCart className="w-4 h-4" />
                Add All Week's Ingredients to Cart
              </button>
              <button
                onClick={() => setWeekPlan({ Mon: {}, Tue: {}, Wed: {}, Thu: {}, Fri: {}, Sat: {}, Sun: {} })}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300"
              >
                Clear Plan
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Recipe Detail Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setSelectedRecipe(null)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56">
                <img src={selectedRecipe.image} alt={selectedRecipe.name} className="w-full h-full object-cover rounded-t-2xl" />
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"
                >
                  ✕
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold mb-1">{selectedRecipe.name}</h2>
                    <p className="text-sm text-gray-500">{selectedRecipe.cuisine} · {selectedRecipe.prepTime}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-sm">{selectedRecipe.rating}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: 'Calories', value: `${selectedRecipe.calories} kcal`, icon: '🔥' },
                    { label: 'Servings', value: selectedRecipe.servings.toString(), icon: '👥' },
                    { label: 'Prep Time', value: selectedRecipe.prepTime, icon: '⏱️' },
                  ].map(stat => (
                    <div key={stat.label} className="bg-gray-50 rounded-xl p-3 text-center">
                      <div className="text-lg mb-1">{stat.icon}</div>
                      <div className="font-semibold text-sm">{stat.value}</div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Ingredients</h3>
                  <div className="space-y-2">
                    {selectedRecipe.ingredients.map((ing, i) => {
                      const product = ing.productId ? PRODUCTS.find(p => p.id === ing.productId) : null;
                      return (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                          <div>
                            <span className="text-sm font-medium">{ing.name}</span>
                            <span className="text-sm text-gray-500 ml-2">({ing.amount})</span>
                          </div>
                          {product && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-green-600 font-medium">₹{product.price}</span>
                              <button
                                onClick={() => { addToCartFn(product); toast.success(`${product.name} added!`); }}
                                className="p-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Steps</h3>
                  <div className="space-y-3">
                    {selectedRecipe.steps.map((step, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-green-600 text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <p className="text-sm text-gray-700">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => { addIngredientsToCart(selectedRecipe); setSelectedRecipe(null); }}
                  className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add All Ingredients to Cart
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function addIngredientsToCart(recipe: Recipe): void {}

export default MealPlanning;
