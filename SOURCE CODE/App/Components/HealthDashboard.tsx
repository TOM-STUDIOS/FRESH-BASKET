import React, { useState } from 'react';
import { ArrowLeft, Heart, Activity, Target, Leaf, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/productsWithImages';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const DIETARY_OPTIONS = [
  { id: 'vegan', label: 'Vegan', icon: '🌱', color: 'bg-green-100 text-green-700 border-green-300' },
  { id: 'vegetarian', label: 'Vegetarian', icon: '🥗', color: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
  { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  { id: 'dairy-free', label: 'Dairy-Free', icon: '🥛', color: 'bg-blue-100 text-blue-700 border-blue-300' },
  { id: 'keto', label: 'Keto', icon: '🥑', color: 'bg-orange-100 text-orange-700 border-orange-300' },
  { id: 'high-protein', label: 'High Protein', icon: '💪', color: 'bg-red-100 text-red-700 border-red-300' },
];

const ALLERGENS = [
  { id: 'nuts', label: 'Nuts', icon: '🥜' },
  { id: 'dairy', label: 'Dairy', icon: '🧀' },
  { id: 'gluten', label: 'Gluten', icon: '🌾' },
  { id: 'eggs', label: 'Eggs', icon: '🥚' },
  { id: 'soy', label: 'Soy', icon: '🫘' },
  { id: 'shellfish', label: 'Shellfish', icon: '🦐' },
];

const weeklyNutrition = [
  { day: 'Mon', calories: 1820, protein: 68, carbs: 220, fat: 55 },
  { day: 'Tue', calories: 1950, protein: 74, carbs: 240, fat: 62 },
  { day: 'Wed', calories: 1680, protein: 62, carbs: 195, fat: 48 },
  { day: 'Thu', calories: 2100, protein: 82, carbs: 255, fat: 70 },
  { day: 'Fri', calories: 1750, protein: 65, carbs: 210, fat: 52 },
  { day: 'Sat', calories: 2250, protein: 88, carbs: 270, fat: 75 },
  { day: 'Sun', calories: 1900, protein: 72, carbs: 230, fat: 60 },
];

const nutritionGoalData = [
  { name: 'Calories', value: 87, fill: '#16a34a' },
  { name: 'Protein', value: 72, fill: '#ea580c' },
  { name: 'Fiber', value: 65, fill: '#3b82f6' },
];

const DIETITIAN_CONSULTATIONS = [
  {
    id: 1,
    name: 'Dr. Ananya Krishnan',
    specialty: 'Sports Nutrition',
    rating: 4.9,
    price: 499,
    experience: '8 years',
    available: 'Today 4 PM',
    avatar: 'AK',
    color: 'bg-green-600',
  },
  {
    id: 2,
    name: 'Dr. Rahul Mehra',
    specialty: 'Weight Management',
    rating: 4.7,
    price: 399,
    experience: '5 years',
    available: 'Today 6 PM',
    avatar: 'RM',
    color: 'bg-blue-600',
  },
  {
    id: 3,
    name: 'Dr. Priya Nair',
    specialty: 'Therapeutic Nutrition',
    rating: 4.8,
    price: 599,
    experience: '12 years',
    available: 'Tomorrow 10 AM',
    avatar: 'PN',
    color: 'bg-orange-600',
  },
];

const HealthDashboard: React.FC = () => {
  const { dietaryFilters, toggleDietaryFilter, orders } = useApp();
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'dietary' | 'consultations'>('overview');
  const [calorieGoal, setCalorieGoal] = useState(2000);

  const toggleAllergen = (id: string) => {
    setSelectedAllergens(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const totalOrderedProducts = orders.flatMap(o => o.items);
  const avgCalories = weeklyNutrition.reduce((s, d) => s + d.calories, 0) / 7;

  const healthScore = Math.min(100, Math.round(
    (dietaryFilters.length * 10) + (selectedAllergens.length * 5) + 55
  ));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.location.href = '#/'} className="p-1 rounded-lg hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-semibold">Health & Wellness</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-3 flex gap-1">
          {(['overview', 'dietary', 'consultations'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                activeTab === tab ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'overview' ? '📊 Overview' : tab === 'dietary' ? '🥗 Dietary' : '👨‍⚕️ Consult'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {activeTab === 'overview' && (
          <>
            {/* Health Score */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm mb-1">Your Health Score</p>
                  <div className="text-5xl font-bold mb-2">{healthScore}</div>
                  <p className="text-green-100 text-sm">
                    {healthScore >= 80 ? '🌟 Excellent! Keep it up!' : healthScore >= 60 ? '👍 Good progress!' : '💪 Room to improve!'}
                  </p>
                </div>
                <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center">
                  <Activity className="w-10 h-10 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                {[
                  { label: 'Avg Daily Cal', value: `${Math.round(avgCalories)}`, icon: '🔥' },
                  { label: 'Orders', value: orders.length.toString(), icon: '🛒' },
                  { label: 'Dietary Goals', value: `${dietaryFilters.length} active`, icon: '🎯' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white/20 rounded-xl p-3 text-center">
                    <div className="text-lg mb-0.5">{stat.icon}</div>
                    <div className="font-bold text-sm">{stat.value}</div>
                    <div className="text-xs text-green-100">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Nutrition Chart */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Weekly Nutrition Intake</h3>
                <div className="flex gap-4 text-xs">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span> Calories</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-orange-500 rounded-full inline-block"></span> Protein (g)</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weeklyNutrition}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="calories" fill="#16a34a" radius={[4, 4, 0, 0]} name="Calories" />
                  <Bar dataKey="protein" fill="#ea580c" radius={[4, 4, 0, 0]} name="Protein (g)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Goals */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold">Nutrition Goals</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Calories', current: Math.round(avgCalories), goal: calorieGoal, unit: 'kcal', color: 'bg-green-500' },
                  { label: 'Protein', current: 72, goal: 80, unit: 'g', color: 'bg-orange-500' },
                  { label: 'Fiber', current: 18, goal: 25, unit: 'g', color: 'bg-blue-500' },
                  { label: 'Hydration', current: 1.8, goal: 2.5, unit: 'L', color: 'bg-cyan-500' },
                ].map(goal => {
                  const pct = Math.min(100, Math.round((goal.current / goal.goal) * 100));
                  return (
                    <div key={goal.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{goal.label}</span>
                        <span className="text-gray-500">{goal.current} / {goal.goal} {goal.unit}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${goal.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{pct}% of daily goal</div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <label className="text-sm font-medium text-gray-700">Daily Calorie Goal: {calorieGoal} kcal</label>
                <input
                  type="range"
                  min={1200}
                  max={3000}
                  step={50}
                  value={calorieGoal}
                  onChange={(e) => setCalorieGoal(Number(e.target.value))}
                  className="w-full mt-2 accent-green-600"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>1200 kcal</span>
                  <span>3000 kcal</span>
                </div>
              </div>
            </div>

            {/* Allergen Scanner */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <h3 className="font-semibold">Allergen Alert Settings</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Select your allergens to receive automatic warnings when browsing products.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {ALLERGENS.map(a => (
                  <button
                    key={a.id}
                    onClick={() => toggleAllergen(a.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-all ${
                      selectedAllergens.includes(a.id)
                        ? 'bg-red-50 border-red-400 text-red-700'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span>{a.icon}</span>
                    <span className="font-medium">{a.label}</span>
                    {selectedAllergens.includes(a.id) && <CheckCircle className="w-3 h-3 ml-auto text-red-600" />}
                  </button>
                ))}
              </div>
              {selectedAllergens.length > 0 && (
                <div className="mt-3 p-3 bg-red-50 rounded-xl border border-red-200">
                  <p className="text-sm text-red-700 font-medium">
                    ⚠️ You'll receive alerts for: {selectedAllergens.join(', ')}
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'dietary' && (
          <>
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <h3 className="font-semibold mb-2">Your Dietary Preferences</h3>
              <p className="text-sm text-gray-600 mb-4">Products will be filtered based on your selections.</p>
              <div className="grid grid-cols-2 gap-3">
                {DIETARY_OPTIONS.map(option => (
                  <button
                    key={option.id}
                    onClick={() => toggleDietaryFilter(option.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      dietaryFilters.includes(option.id)
                        ? option.color + ' border-current'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl">{option.icon}</span>
                    <div className="text-left">
                      <div className="font-semibold">{option.label}</div>
                    </div>
                    {dietaryFilters.includes(option.id) && (
                      <CheckCircle className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended products based on diet */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold">Recommended for You</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {PRODUCTS.slice(0, 8).map(product => (
                  <div key={product.id} className="bg-gray-50 rounded-xl p-3">
                    <div className="h-24 bg-white rounded-lg mb-2 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-xs font-medium text-gray-800 truncate">{product.name}</p>
                    <p className="text-xs text-green-600 font-semibold">₹{product.price}</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {product.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Eco choices */}
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-5 border border-green-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">♻️</span>
                <h3 className="font-semibold text-green-800">Sustainable & Eco Choices</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { icon: '🌿', title: 'Organic Products', desc: 'Certified organic, no pesticides', count: '42 products' },
                  { icon: '📦', title: 'Plastic-Free', desc: 'Sustainable packaging only', count: '28 products' },
                  { icon: '🚜', title: 'Local Farmers', desc: 'Within 100km from source', count: '15 farms' },
                ].map(choice => (
                  <div key={choice.title} className="bg-white rounded-xl p-4 border border-green-200">
                    <div className="text-2xl mb-2">{choice.icon}</div>
                    <div className="font-semibold text-sm text-gray-800">{choice.title}</div>
                    <div className="text-xs text-gray-600 mb-2">{choice.desc}</div>
                    <div className="text-xs font-medium text-green-600">{choice.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'consultations' && (
          <>
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 mb-4">
              <p className="text-sm text-blue-800">
                <strong>🩺 Expert Consultations</strong> — Book a 1-on-1 session with certified nutritionists for personalized meal plans and dietary advice.
              </p>
            </div>

            <div className="space-y-4">
              {DIETITIAN_CONSULTATIONS.map(doc => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-5 border border-gray-200 flex items-start gap-4"
                >
                  <div className={`w-16 h-16 ${doc.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                    {doc.avatar}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                        <p className="text-sm text-gray-600">{doc.specialty}</p>
                        <p className="text-xs text-gray-500 mt-1">{doc.experience} experience</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          <span className="text-yellow-500">★</span>
                          <span className="text-sm font-medium">{doc.rating}</span>
                        </div>
                        <div className="text-lg font-bold text-green-600">₹{doc.price}</div>
                        <div className="text-xs text-gray-500">per session</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        Available: {doc.available}
                      </div>
                      <button className="flex-1 py-2 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors">
                        Book Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-5 text-white mt-4">
              <h3 className="font-bold mb-2">📱 Health App Integration</h3>
              <p className="text-green-100 text-sm mb-4">
                Sync your purchases with Apple Health or Google Fit to auto-track nutritional intake.
              </p>
              <div className="flex gap-3">
                <button className="flex-1 bg-white text-green-600 rounded-xl py-2 text-sm font-semibold hover:bg-green-50">
                  🍎 Connect Apple Health
                </button>
                <button className="flex-1 bg-white text-green-600 rounded-xl py-2 text-sm font-semibold hover:bg-green-50">
                  🤖 Connect Google Fit
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HealthDashboard;
