import { Search, Filter } from 'lucide-react';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceFilter: string;
  onPriceFilterChange: (filter: string) => void;
}

export default function FilterBar({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  priceFilter,
  onPriceFilterChange
}: FilterBarProps) {
  const categories = [
    { value: 'all', label: 'All Categories', icon: '🌟' },
    { value: 'workout', label: 'Workouts', icon: '⚡' },
    { value: 'nutrition', label: 'Nutrition', icon: '🥗' },
    { value: 'access', label: 'Access Passes', icon: '🔑' },
    { value: 'progress', label: 'Progress Badges', icon: '🏆' }
  ];

  const priceFilters = [
    { value: 'all', label: 'All Prices' },
    { value: 'low', label: 'Under 0.05 ETH' },
    { value: 'medium', label: '0.05 - 0.1 ETH' },
    { value: 'high', label: 'Above 0.1 ETH' }
  ];

  return (
    <div className="bg-surface rounded-lg p-4 mb-6 border border-gray-700">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        {/* Search */}
        <div className="relative flex-1 w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search NFTs..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => onCategoryChange(category.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                selectedCategory === category.value
                  ? 'bg-primary text-white'
                  : 'bg-bg text-text-secondary hover:text-text-primary hover:bg-surface'
              }`}
            >
              <span className="mr-1">{category.icon}</span>
              {category.label}
            </button>
          ))}
        </div>

        {/* Price Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-text-secondary" />
          <select
            value={priceFilter}
            onChange={(e) => onPriceFilterChange(e.target.value)}
            className="input min-w-[140px]"
          >
            {priceFilters.map((filter) => (
              <option key={filter.value} value={filter.value} className="bg-surface">
                {filter.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}