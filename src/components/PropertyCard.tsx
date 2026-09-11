import React from 'react';
import { Link } from 'react-router-dom';
import { Property } from '../types';

export const PropertyCard: React.FC<{ property: Property }> = ({ property }) => {
  return (
    <div className="group bg-white dark:bg-[#16222b] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-teal-500/50 dark:hover:border-teal-400/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-white/90 dark:bg-black/75 backdrop-blur-md text-gray-900 dark:text-white capitalize shadow-sm">
            {property.gender === 'unisex' ? 'Co-ed' : `${property.gender} only`}
          </span>
          {property.featured && (
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-teal-600 text-white shadow-sm">
              Popular
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold">
            <span className="text-amber-400">★</span>
            <span>{property.rating}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-teal-600 dark:text-teal-400 font-medium mb-1">
            <span className="material-symbols-outlined text-sm leading-none">location_on</span>
            <span>{property.location.area}, {property.location.city}</span>
          </div>
          <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            {property.name}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
            {property.tagline}
          </p>
        </div>

        {/* Amenities Highlights */}
        <div className="flex flex-wrap gap-1.5">
          {property.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-[11px] px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium"
            >
              {amenity}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className="text-[11px] px-1.5 py-0.5 rounded-md text-gray-400 font-medium">
              +{property.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Pricing & CTA */}
        <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">Starts at</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-extrabold text-gray-900 dark:text-white">
                ₹{property.pricePerMonth.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-gray-500">/mo</span>
            </div>
          </div>

          <Link
            to={`/property/${property.id}`}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 hover:bg-teal-600 hover:text-white transition-all"
          >
            <span>View Details</span>
            <span className="material-symbols-outlined text-sm leading-none">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
