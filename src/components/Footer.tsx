import React from 'react';
import { Link } from 'react-router-dom';
import { StayEasyLogo } from './Navbar';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0c141a] text-gray-600 dark:text-gray-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <StayEasyLogo className="size-6 text-teal-600 dark:text-teal-400" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">StayEasy</span>
            </div>
            <p className="text-sm leading-relaxed">
              Find verified student hostels, PG rooms, and coliving spaces with zero brokerage and seamless bookings.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 tracking-wider uppercase">
              Top Cities
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/explore?city=Bangalore" className="hover:text-teal-600 dark:hover:text-teal-400">Bangalore</Link></li>
              <li><Link to="/explore?city=Pune" className="hover:text-teal-600 dark:hover:text-teal-400">Pune</Link></li>
              <li><Link to="/explore?city=Delhi" className="hover:text-teal-600 dark:hover:text-teal-400">Delhi NCR</Link></li>
              <li><Link to="/explore?city=Hyderabad" className="hover:text-teal-600 dark:hover:text-teal-400">Hyderabad</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 tracking-wider uppercase">
              Stay Types
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/explore?type=hostel" className="hover:text-teal-600 dark:hover:text-teal-400">Student Hostels</Link></li>
              <li><Link to="/explore?type=pg" className="hover:text-teal-600 dark:hover:text-teal-400">Executive PGs</Link></li>
              <li><Link to="/explore?gender=female" className="hover:text-teal-600 dark:hover:text-teal-400">Women-Only Stays</Link></li>
              <li><Link to="/explore?gender=male" className="hover:text-teal-600 dark:hover:text-teal-400">Boys PGs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 tracking-wider uppercase">
              Support
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:support@stayeasy.com" className="hover:text-teal-600 dark:hover:text-teal-400">support@stayeasy.com</a></li>
              <li><span className="text-xs text-gray-400">24/7 Student Concierge & Help Desk</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} StayEasy Inc. All rights reserved.</p>
          <p className="text-gray-400">Designed with modern UI aesthetics.</p>
        </div>
      </div>
    </footer>
  );
};
