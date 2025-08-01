import React, { useState } from 'react';
import { Search, Filter, X, ChevronDown, ChevronUp } from 'lucide-react';

const SearchFilterSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    category: null,
    price: null,
    format: null,
    rating: null,
  });

  // Filter options
  const categories = ['Beats', 'Templates', 'Fonts', 'Illustrations'];
  const priceRanges = ['$0-$50', '$50-$100', '$100-$200', '$200+'];
  const formats = ['PSD', 'AI', 'Figma', 'Sketch'];
  const ratings = ['4+ Stars', '3+ Stars', 'Newest', 'Popular'];

  const toggleFilter = (filterType, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === value ? null : value,
    }));
  };

  const clearFilters = () => {
    setActiveFilters({
      category: null,
      price: null,
      format: null,
      rating: null,
    });
  };

  return (
    <div className="py-12 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="relative flex items-center mb-6">
          <div className="absolute left-4 text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search by product, category, or tag..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-6 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent font-['Inter']"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="ml-4 flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-3 transition-colors duration-300"
          >
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300 font-['Inter']">Filters</span>
            {isFilterOpen ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        {/* Active Filters (if any) */}
        {Object.values(activeFilters).some(Boolean) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {Object.entries(activeFilters).map(([key, value]) => {
              if (!value) return null;
              return (
                <div
                  key={`${key}-${value}`}
                  className="flex items-center bg-white/5 border border-white/10 rounded-lg px-3 py-1.5"
                >
                  <span className="text-gray-300 text-sm font-['Inter'] capitalize">{key}:</span>
                  <span className="text-white ml-1 text-sm font-medium">{value}</span>
                  <button
                    onClick={() => toggleFilter(key, value)}
                    className="ml-2 text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
            <button
              onClick={clearFilters}
              className="text-red-500 hover:text-red-400 text-sm font-['Inter'] ml-auto"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Filter Panel (Dropdown) */}
        {isFilterOpen && (
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category Filter */}
              <div>
                <h4 className="text-white mb-3 font-['Inter'] font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  Category
                </h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => toggleFilter('category', category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        activeFilters.category === category
                          ? 'bg-red-500/20 text-white border border-red-500/50'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h4 className="text-white mb-3 font-['Inter'] font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Price Range
                </h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => toggleFilter('price', range)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        activeFilters.price === range
                          ? 'bg-red-500/20 text-white border border-red-500/50'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format Filter */}
              <div>
                <h4 className="text-white mb-3 font-['Inter'] font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                  File Format
                </h4>
                <div className="space-y-2">
                  {formats.map((format) => (
                    <button
                      key={format}
                      onClick={() => toggleFilter('format', format)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        activeFilters.format === format
                          ? 'bg-red-500/20 text-white border border-red-500/50'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="text-white mb-3 font-['Inter'] font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                  Rating
                </h4>
                <div className="space-y-2">
                  {ratings.map((rating) => (
                    <button
                      key={rating}
                      onClick={() => toggleFilter('rating', rating)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        activeFilters.rating === rating
                          ? 'bg-red-500/20 text-white border border-red-500/50'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilterSection;