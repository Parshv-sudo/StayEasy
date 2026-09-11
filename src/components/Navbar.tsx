import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export const StayEasyLogo: React.FC<{ className?: string }> = ({ className = 'size-8 text-teal-600 dark:text-teal-400' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export const Navbar: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const location = useLocation();

  const navLinks = [
    { label: 'Explore Stays', href: '/explore' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'List Property', href: '/list-property' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 dark:bg-[#101a22]/85 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform duration-200 border border-teal-200/50 dark:border-teal-800/50">
            <StayEasyLogo className="size-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-1">
              Stay<span className="text-teal-600 dark:text-teal-400">Easy</span>
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-widest text-gray-400 -mt-1">
              Smart Student & PG Stays
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`transition-colors py-1 relative ${
                  isActive
                    ? 'text-teal-600 dark:text-teal-400 font-semibold'
                    : 'text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Switcher */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 transition-colors"
          >
            {isDarkMode ? (
              <span className="material-symbols-outlined text-lg leading-none block text-amber-400">
                light_mode
              </span>
            ) : (
              <span className="material-symbols-outlined text-lg leading-none block text-gray-600">
                dark_mode
              </span>
            )}
          </button>

          <Link
            to="/explore"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl text-white bg-teal-600 hover:bg-teal-700 active:scale-95 shadow-sm shadow-teal-600/20 transition-all"
          >
            Find a Room
          </Link>
        </div>
      </div>
    </header>
  );
};
