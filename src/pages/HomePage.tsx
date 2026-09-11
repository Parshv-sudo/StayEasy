import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MOCK_PROPERTIES } from '../data/mockProperties';
import { PropertyCard } from '../components/PropertyCard';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchCity, setSearchCity] = useState('');
  const [selectedGender, setSelectedGender] = useState('all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.set('city', searchCity);
    if (selectedGender !== 'all') params.set('gender', selectedGender);
    navigate(`/explore?${params.toString()}`);
  };

  const featuredStays = MOCK_PROPERTIES.slice(0, 3);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-teal-50/60 via-white to-background-light dark:from-teal-950/20 dark:via-[#101a22] dark:to-[#101a22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/70 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 text-xs font-semibold border border-teal-200/50 dark:border-teal-800/50">
              <span className="size-2 rounded-full bg-teal-500 animate-ping" />
              Over 500+ Verified Student Rooms & Coliving PGs
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
              Find Your Ideal Stay <br />
              <span className="text-teal-600 dark:text-teal-400">Zero Brokerage. Complete Comfort.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover sanitized hostels, fully-managed student PGs, and shared apartments near your college or tech park. Book online in minutes.
            </p>

            {/* Smart Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-8 p-3 rounded-2xl bg-white dark:bg-[#182631] shadow-xl border border-gray-200/80 dark:border-gray-800 flex flex-col md:flex-row gap-3 items-center max-w-3xl mx-auto"
            >
              <div className="flex-1 w-full flex items-center gap-3 px-3">
                <span className="material-symbols-outlined text-teal-600 dark:text-teal-400">search</span>
                <input
                  type="text"
                  placeholder="Enter city, college, or area (e.g. Bangalore, Pune, Noida)..."
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full bg-transparent text-sm focus:outline-none text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>

              <div className="w-full md:w-44 border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700 px-3 py-1">
                <select
                  value={selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                  className="w-full bg-transparent text-sm text-gray-700 dark:text-gray-200 focus:outline-none font-medium cursor-pointer"
                >
                  <option value="all" className="dark:bg-[#182631]">All Genders</option>
                  <option value="male" className="dark:bg-[#182631]">Male Only</option>
                  <option value="female" className="dark:bg-[#182631]">Female Only</option>
                  <option value="unisex" className="dark:bg-[#182631]">Co-ed / Unisex</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-md shadow-teal-600/30 flex items-center justify-center gap-2"
              >
                <span>Search</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </form>

            {/* Quick Filter Tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-gray-500 dark:text-gray-400">
              <span>Popular searches:</span>
              {['Koramangala', 'Viman Nagar', 'Hinjewadi', 'Noida Sec 62', 'Gachibowli'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => navigate(`/explore?query=${tag}`)}
                  className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-teal-50 hover:text-teal-600 dark:hover:bg-teal-950/50 dark:hover:text-teal-300 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Featured Stays for Students
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Top-rated verified hostels and PGs with student-friendly amenities.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
          >
            <span>View all listings</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredStays.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Why Choose StayEasy Value Props */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-teal-600 to-teal-800 text-white p-8 sm:p-12 shadow-xl">
          <div className="max-w-2xl mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">Why Students & Parents Trust StayEasy</h3>
            <p className="text-teal-100 text-sm sm:text-base">
              Say goodbye to stressful hostel hunts, hidden charges, and misleading photos. We make student living effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-2">
              <span className="material-symbols-outlined text-3xl text-teal-200">verified</span>
              <h4 className="font-bold text-base">100% Verified Properties</h4>
              <p className="text-xs text-teal-100 leading-relaxed">
                Every hostel and PG is physically inspected for hygiene, biometric security, and listed amenities.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-2">
              <span className="material-symbols-outlined text-3xl text-teal-200">money_off</span>
              <h4 className="font-bold text-base">Zero Brokerage Fee</h4>
              <p className="text-xs text-teal-100 leading-relaxed">
                Direct booking without paying a single rupee to middlemen or brokers. Instant digital receipt.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-2">
              <span className="material-symbols-outlined text-3xl text-teal-200">support_agent</span>
              <h4 className="font-bold text-base">24/7 Student Assistance</h4>
              <p className="text-xs text-teal-100 leading-relaxed">
                Dedicated concierge team to handle roommate queries, food preferences, and instant maintenance tickets.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
