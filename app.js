const { useState, useMemo } = React;

// Comprehensive oxalate database from Harvard/University of Chicago data
const oxalateDatabase = [
  // Very High Oxalate (>100mg per serving) - AVOID
  { name: "Spinach, cooked", oxalate: 755, serving: "1 cup", category: "Vegetables", level: "very-high" },
  { name: "Rhubarb, cooked", oxalate: 541, serving: "1/2 cup", category: "Vegetables", level: "very-high" },
  { name: "Almonds", oxalate: 122, serving: "11 nuts", category: "Nuts", level: "very-high" },
  { name: "Buckwheat groats, cooked", oxalate: 133, serving: "1 cup", category: "Grains", level: "very-high" },
  { name: "Rice bran", oxalate: 281, serving: "1/4 cup", category: "Grains", level: "very-high" },
  { name: "Miso soup", oxalate: 111, serving: "1 cup", category: "Soups", level: "very-high" },
  
  // High Oxalate (40-100mg per serving) - USE CAUTION
  { name: "Baked potato with skin", oxalate: 97, serving: "1 medium", category: "Vegetables", level: "high" },
  { name: "French fries", oxalate: 51, serving: "4 oz", category: "Vegetables", level: "high" },
  { name: "Sweet potato, baked", oxalate: 56, serving: "1 medium", category: "Vegetables", level: "high" },
  { name: "Beets, cooked", oxalate: 87, serving: "1 cup", category: "Vegetables", level: "high" },
  { name: "Cashews", oxalate: 49, serving: "1 oz", category: "Nuts", level: "high" },
  { name: "Peanuts", oxalate: 187, serving: "3 oz", category: "Nuts", level: "high" },
  { name: "Pecans", oxalate: 202, serving: "3 oz", category: "Nuts", level: "high" },
  { name: "Walnuts", oxalate: 74, serving: "1 oz", category: "Nuts", level: "high" },
  { name: "Hot chocolate", oxalate: 65, serving: "1 cup", category: "Beverages", level: "high" },
  { name: "Chocolate, dark", oxalate: 117, serving: "100g", category: "Sweets", level: "high" },
  { name: "Tofu", oxalate: 140, serving: "100g", category: "Protein", level: "high" },
  { name: "Navy beans, cooked", oxalate: 76, serving: "1 cup", category: "Legumes", level: "high" },
  { name: "Okra, cooked", oxalate: 146, serving: "100g", category: "Vegetables", level: "high" },
  { name: "Collard greens, cooked", oxalate: 74, serving: "100g", category: "Vegetables", level: "high" },
  { name: "Potato chips", oxalate: 21, serving: "1 oz", category: "Snacks", level: "high" },
  { name: "Carrot juice", oxalate: 27, serving: "1 cup", category: "Beverages", level: "high" },
  { name: "Dates", oxalate: 24, serving: "1 date", category: "Fruits", level: "high" },
  { name: "Raspberries", oxalate: 48, serving: "1 cup", category: "Fruits", level: "high" },
  { name: "Wheat germ", oxalate: 269, serving: "100g", category: "Grains", level: "high" },
  { name: "Bran flakes cereal", oxalate: 141, serving: "100g", category: "Grains", level: "high" },
  { name: "Soy milk", oxalate: 20, serving: "1 cup", category: "Beverages", level: "high" },
  { name: "Tahini", oxalate: 40, serving: "1 tbsp", category: "Spreads", level: "high" },
  
  // Moderate Oxalate (10-40mg per serving) - LIMIT PORTIONS
  { name: "Tomato sauce", oxalate: 32, serving: "1/2 cup", category: "Vegetables", level: "moderate" },
  { name: "Turnips, cooked", oxalate: 17, serving: "1/2 cup", category: "Vegetables", level: "moderate" },
  { name: "Blueberries", oxalate: 15, serving: "1 cup", category: "Fruits", level: "moderate" },
  { name: "Blackberries", oxalate: 18, serving: "1 cup", category: "Fruits", level: "moderate" },
  { name: "Strawberries, canned", oxalate: 15, serving: "1 cup", category: "Fruits", level: "moderate" },
  { name: "Orange", oxalate: 10, serving: "1 medium", category: "Fruits", level: "moderate" },
  { name: "Avocado", oxalate: 19, serving: "1 whole", category: "Fruits", level: "moderate" },
  { name: "Kiwi", oxalate: 16, serving: "1 medium", category: "Fruits", level: "moderate" },
  { name: "Grapefruit", oxalate: 22, serving: "1/2 fruit", category: "Fruits", level: "moderate" },
  { name: "Figs, dried", oxalate: 10, serving: "2 figs", category: "Fruits", level: "moderate" },
  { name: "Pineapple, dried", oxalate: 30, serving: "1/2 cup", category: "Fruits", level: "moderate" },
  { name: "Spaghetti, cooked", oxalate: 11, serving: "1 cup", category: "Grains", level: "moderate" },
  { name: "White bread", oxalate: 14, serving: "100g", category: "Grains", level: "moderate" },
  { name: "Bagel, NY style", oxalate: 40, serving: "1 bagel", category: "Grains", level: "moderate" },
  { name: "French toast", oxalate: 13, serving: "2 slices", category: "Grains", level: "moderate" },
  { name: "Cake, sponge", oxalate: 15, serving: "1 slice", category: "Sweets", level: "moderate" },
  { name: "Brownie", oxalate: 25, serving: "1/2 brownie", category: "Sweets", level: "moderate" },
  { name: "Peanut butter", oxalate: 13, serving: "1 tbsp", category: "Spreads", level: "moderate" },
  { name: "Black tea, brewed 3 min", oxalate: 16, serving: "1 cup", category: "Beverages", level: "moderate" },
  { name: "Green tea, brewed 1 min", oxalate: 5, serving: "1 cup", category: "Beverages", level: "moderate" },
  { name: "Lemonade", oxalate: 16, serving: "8 oz", category: "Beverages", level: "moderate" },
  { name: "Tomato juice", oxalate: 15, serving: "8 oz", category: "Beverages", level: "moderate" },
  { name: "Beer", oxalate: 4, serving: "12 oz can", category: "Beverages", level: "moderate" },
  { name: "Chocolate milk", oxalate: 7, serving: "1 cup", category: "Beverages", level: "moderate" },
  { name: "Hummus", oxalate: 14, serving: "1/4 cup", category: "Protein", level: "moderate" },
  { name: "Corn grits", oxalate: 41, serving: "100g", category: "Grains", level: "moderate" },
  
  // Low Oxalate (<10mg per serving) - SAFE
  { name: "Banana", oxalate: 3, serving: "1 medium", category: "Fruits", level: "low" },
  { name: "Apple", oxalate: 3, serving: "1 medium", category: "Fruits", level: "low" },
  { name: "Peach", oxalate: 4, serving: "1 medium", category: "Fruits", level: "low" },
  { name: "Pear", oxalate: 2, serving: "1 medium", category: "Fruits", level: "low" },
  { name: "Grapes", oxalate: 3, serving: "1 cup", category: "Fruits", level: "low" },
  { name: "Melon, cantaloupe", oxalate: 2, serving: "1 cup", category: "Fruits", level: "low" },
  { name: "Watermelon", oxalate: 3, serving: "1 cup", category: "Fruits", level: "low" },
  { name: "Mango", oxalate: 5, serving: "1/2 cup", category: "Fruits", level: "low" },
  { name: "Pineapple, fresh", oxalate: 2, serving: "1 cup", category: "Fruits", level: "low" },
  { name: "Tomato, fresh", oxalate: 7, serving: "1 medium", category: "Vegetables", level: "low" },
  { name: "Cauliflower", oxalate: 2, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Cucumber", oxalate: 2, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Lettuce, iceberg", oxalate: 2, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Lettuce, romaine", oxalate: 2, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Kale", oxalate: 2, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Arugula", oxalate: 3, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Mushrooms", oxalate: 2, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Onions", oxalate: 3, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Peas, green", oxalate: 3, serving: "1/2 cup", category: "Vegetables", level: "low" },
  { name: "Zucchini", oxalate: 3, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Broccoli", oxalate: 2, serving: "1/2 cup", category: "Vegetables", level: "low" },
  { name: "Bell peppers", oxalate: 4, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Cabbage", oxalate: 3, serving: "1 cup", category: "Vegetables", level: "low" },
  { name: "Corn, fresh", oxalate: 2, serving: "1/2 cup", category: "Vegetables", level: "low" },
  { name: "White rice, cooked", oxalate: 4, serving: "1 cup", category: "Grains", level: "low" },
  { name: "Oat bran", oxalate: 7, serving: "1/4 cup", category: "Grains", level: "low" },
  { name: "Corn flour", oxalate: 5, serving: "1/4 cup", category: "Grains", level: "low" },
  { name: "Popcorn, air-popped", oxalate: 5, serving: "1 cup", category: "Snacks", level: "low" },
  { name: "Pretzels", oxalate: 5, serving: "1 oz", category: "Snacks", level: "low" },
  { name: "Corn chips", oxalate: 7, serving: "1 oz", category: "Snacks", level: "low" },
  { name: "Coffee, brewed", oxalate: 1, serving: "1 cup", category: "Beverages", level: "low" },
  { name: "Coffee, decaf", oxalate: 2, serving: "1 cup", category: "Beverages", level: "low" },
  { name: "Apple juice", oxalate: 2, serving: "1 cup", category: "Beverages", level: "low" },
  { name: "Orange juice", oxalate: 4, serving: "1 cup", category: "Beverages", level: "low" },
  { name: "Grape juice", oxalate: 3, serving: "1 cup", category: "Beverages", level: "low" },
  { name: "Pineapple juice", oxalate: 3, serving: "1 cup", category: "Beverages", level: "low" },
  { name: "Milk, whole", oxalate: 0, serving: "1 cup", category: "Dairy", level: "low" },
  { name: "Yogurt, plain", oxalate: 0, serving: "1 cup", category: "Dairy", level: "low" },
  { name: "Cheese, cheddar", oxalate: 0, serving: "1 oz", category: "Dairy", level: "low" },
  { name: "Cottage cheese", oxalate: 0, serving: "1/2 cup", category: "Dairy", level: "low" },
  { name: "Ice cream", oxalate: 0, serving: "1/2 cup", category: "Dairy", level: "low" },
  { name: "Chicken breast", oxalate: 0, serving: "4 oz", category: "Protein", level: "low" },
  { name: "Beef", oxalate: 0, serving: "4 oz", category: "Protein", level: "low" },
  { name: "Pork", oxalate: 0, serving: "4 oz", category: "Protein", level: "low" },
  { name: "Fish, all types", oxalate: 0, serving: "4 oz", category: "Protein", level: "low" },
  { name: "Eggs", oxalate: 0, serving: "1 egg", category: "Protein", level: "low" },
  { name: "Flax seeds", oxalate: 0, serving: "1 tbsp", category: "Seeds", level: "low" },
  { name: "Pumpkin seeds", oxalate: 17, serving: "1 cup", category: "Seeds", level: "low" },
  { name: "Sunflower seeds", oxalate: 17, serving: "1 cup", category: "Seeds", level: "low" },
];

const OxalateDetector = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const categories = ['All', ...new Set(oxalateDatabase.map(food => food.category))];

  const filteredFoods = useMemo(() => {
    return oxalateDatabase.filter(food => {
      const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || food.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchTerm, selectedCategory, selectedLevel]);

  const getLevelColor = (level) => {
    switch(level) {
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      case 'moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'very-high': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getLevelBadge = (level) => {
    const labels = {
      'low': 'LOW',
      'moderate': 'MODERATE',
      'high': 'HIGH',
      'very-high': 'VERY HIGH'
    };
    return labels[level] || level.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-8 mb-8 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 flex items-center gap-3">
            <svg className="text-yellow-300" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            Oxalate Content Detector
          </h1>
          <p className="text-indigo-100 text-lg">
            Discover the oxalate content of foods • Harvard & UChicago Medicine data
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-l-4 border-blue-500">
          <div className="flex gap-3 mb-3">
            <svg className="text-blue-600 flex-shrink-0" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <h3 className="font-bold text-xl text-gray-800">Daily Oxalate Guidelines</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4 ml-9">
            <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="font-semibold text-green-900 mb-2">✓ Ideal Goal</p>
              <p className="text-green-800">50-100 mg per day</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="font-semibold text-blue-900 mb-2">✓ Calcium Intake</p>
              <p className="text-blue-800">1000mg daily reduces absorption</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500 md:col-span-2">
              <p className="font-semibold text-purple-900 mb-2">💡 Pro Tip</p>
              <p className="text-purple-800">Pair high-oxalate foods with dairy products to minimize oxalate absorption</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Search for Any Food
          </h2>
          
          <div className="space-y-4">
            <div className="relative">
              <svg className="absolute left-4 top-4 text-gray-400" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <input
                type="text"
                placeholder="Type a food name (e.g., spinach, almonds, chicken)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all"
              />
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all bg-white"
              >
                <option value="All">All Categories</option>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all bg-white"
              >
                <option value="All">All Oxalate Levels</option>
                <option value="low">✓ Low (Safe)</option>
                <option value="moderate">⚠ Moderate</option>
                <option value="high">⚠ High</option>
                <option value="very-high">✕ Very High</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
              {filteredFoods.length}
            </div>
            Food{filteredFoods.length !== 1 ? 's' : ''} Found
          </h2>
          
          {filteredFoods.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <svg className="mx-auto mb-6 opacity-30" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <p className="text-xl font-semibold mb-2">No foods found</p>
              <p className="text-gray-400">Try different search terms or adjust your filters</p>
            </div>
          ) : (
            <div className="grid gap-5">
              {filteredFoods.map((food, index) => (
                <div 
                  key={index}
                  className={`border-2 rounded-xl p-6 transition-all hover:shadow-lg hover:scale-102 ${getLevelColor(food.level)}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl mb-2">{food.name}</h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white bg-opacity-50">
                          {food.category}
                        </span>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border-2 ${getLevelColor(food.level)}`}>
                          {getLevelBadge(food.level)} OXALATE
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 bg-white bg-opacity-50 rounded-lg p-4">
                      <div className="text-4xl font-bold">
                        {food.oxalate} <span className="text-xl">mg</span>
                      </div>
                      <div className="text-sm font-medium opacity-75">
                        per {food.serving}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-600 bg-white rounded-2xl shadow-lg p-6">
          <p className="mb-2 font-semibold text-gray-800">
            📚 Data Sources: Harvard School of Public Health • University of Chicago Medicine
          </p>
          <p className="text-xs text-gray-500">
            This tool is for informational purposes only. Always consult with a healthcare provider for personalized medical advice.
          </p>
        </div>
      </div>
    </div>
  );
};

ReactDOM.render(<OxalateDetector />, document.getElementById('root'));
