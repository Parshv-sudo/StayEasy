import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_PROPERTIES } from '../data/mockProperties';
import { PropertyCard } from '../components/PropertyCard';

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('query') || '';
  const cityParam = searchParams.get('city') || '';
  const genderParam = searchParams.get('gender') || 'all';

  const [searchQuery, setSearchQuery] = useState(queryParam || cityParam);
  const [selectedGender, setSelectedGender] = useState(genderParam);
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price-low' | 'price-high'>('rating');

  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter((prop) => {
      // Query filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = prop.name.toLowerCase().includes(q);
        const matchesCity = prop.location.city.toLowerCase().includes(q);
        const matchesArea = prop.location.area.toLowerCase().includes(q);
        if (!matchesName && !matchesCity && !matchesArea) return false;
      }

      // Gender filter
      if (selectedGender !== 'all' && prop.gender !== selectedGender) {
        return false;
      }

      // Property type filter
      if (selectedType !== 'all' && prop.propertyType !== selectedType) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.pricePerMonth - b.pricePerMonth;
      if (sortBy === 'price-high') return b.pricePerMonth - a.pricePerMonth;
      return b.rating - a.rating;
    });
  }, [searchQuery, selectedGender, selectedType, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Search Header */}
      <div className="bg-white dark:bg-[#16222b] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
            <span className="material-symbols-outlined text-teal-600 dark:text-teal-400">search</span>
            <input
              type="text"
              placeholder="Search by city, college, or neighborhood..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm focus:outline-none text-gray-900 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-gray-400 hover:text-gray-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Gender Filter */}
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="all">All Genders</option>
              <option value="male">Boys Only</option>
              <option value="female">Girls Only</option>
              <option value="unisex">Co-ed / Unisex</option>
            </select>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="hostel">Hostels</option>
              <option value="pg">Paying Guest (PG)</option>
              <option value="apartment">Apartments</option>
            </select>

            {/* Sort Order */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Available Stays <span className="text-sm font-normal text-gray-500">({filteredProperties.length} found)</span>
          </h2>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-[#16222b] rounded-2xl border border-gray-200 dark:border-gray-800 space-y-3">
            <span className="material-symbols-outlined text-5xl text-gray-400">search_off</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">No properties matched your criteria</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              Try adjusting your search terms, changing the gender filter, or exploring other locations.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedGender('all');
                setSelectedType('all');
              }}
              className="mt-2 px-4 py-2 text-xs font-semibold rounded-xl bg-teal-600 text-white hover:bg-teal-700"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
