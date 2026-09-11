import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_PROPERTIES } from '../data/mockProperties';

export const PropertyDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = MOCK_PROPERTIES.find((p) => p.id === id) || MOCK_PROPERTIES[0];

  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const selectedRoom = property.roomTypes[selectedRoomIndex] || property.roomTypes[0];

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
        <Link to="/" className="hover:text-teal-600">Home</Link>
        <span>/</span>
        <Link to="/explore" className="hover:text-teal-600">Explore</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium truncate">{property.name}</span>
      </div>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-300 capitalize">
              {property.gender} only
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 capitalize">
              {property.propertyType}
            </span>
            {property.verified && (
              <span className="inline-flex items-center gap-1 text-xs text-teal-600 dark:text-teal-400 font-semibold">
                <span className="material-symbols-outlined text-sm">verified</span> Verified Property
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
            {property.name}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-base text-teal-600">location_on</span>
            <span>{property.location.address}, {property.location.city}</span>
            {property.location.distanceToCampus && (
              <span className="text-teal-600 dark:text-teal-400 font-medium">({property.location.distanceToCampus})</span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-gray-400 block">Monthly rent from</span>
            <div className="flex items-baseline gap-1 justify-end">
              <span className="text-2xl font-black text-gray-900 dark:text-white">
                ₹{property.pricePerMonth.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-gray-500">/mo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="space-y-3">
        <div className="aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-md">
          <img
            src={property.images[activeImageIndex] || property.images[0]}
            alt={property.name}
            className="w-full h-full object-cover"
          />
        </div>
        {property.images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative rounded-xl overflow-hidden aspect-[16/10] w-28 flex-shrink-0 border-2 transition-all ${
                  activeImageIndex === idx
                    ? 'border-teal-500 shadow-md scale-105'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content & Booking Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Left 2 Cols: Details, Amenities, Room Types */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <div className="bg-white dark:bg-[#16222b] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-3">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">About the Property</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Room Types */}
          <div className="bg-white dark:bg-[#16222b] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Available Room Sharing Plans</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {property.roomTypes.map((room, idx) => {
                const isSelected = selectedRoomIndex === idx;
                return (
                  <div
                    key={room.name}
                    onClick={() => setSelectedRoomIndex(idx)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/40 dark:bg-teal-950/30 shadow-sm'
                        : 'border-gray-200 dark:border-gray-700 hover:border-teal-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-sm text-gray-900 dark:text-white">{room.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-300 font-semibold">
                        {room.available} left
                      </span>
                    </div>
                    <div className="text-lg font-extrabold text-teal-600 dark:text-teal-400 mb-2">
                      ₹{room.price.toLocaleString('en-IN')} <span className="text-xs font-normal text-gray-500">/mo</span>
                    </div>
                    <ul className="text-xs text-gray-500 space-y-1">
                      {room.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-xs text-teal-500">check</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-white dark:bg-[#16222b] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Amenities & Facilities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {property.amenities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-xs font-medium text-gray-800 dark:text-gray-200"
                >
                  <span className="material-symbols-outlined text-teal-600 text-sm">check_circle</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* House Rules */}
          <div className="bg-white dark:bg-[#16222b] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-3">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">House Guidelines</h2>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
              {property.rules.map((rule) => (
                <li key={rule} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-500 text-sm">info</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Col: Instant Booking & Visit Box */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#16222b] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg sticky top-24 space-y-5">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">
              Schedule Free Visit or Reserve
            </h3>

            {bookingSuccess && (
              <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200 text-xs flex items-center gap-2">
                <span className="material-symbols-outlined text-base">check_circle</span>
                <span>Visit scheduled! The property host will call you shortly.</span>
              </div>
            )}

            <form onSubmit={handleBookVisit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Selected Room Type
                </label>
                <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 text-xs font-bold text-teal-700 dark:text-teal-300 flex justify-between">
                  <span>{selectedRoom.name}</span>
                  <span>₹{selectedRoom.price.toLocaleString('en-IN')}/mo</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3 py-2 text-xs rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-teal-500 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 text-xs rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-teal-500 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Preferred Visit Date
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-teal-500 text-gray-900 dark:text-white"
                />
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-gray-800 space-y-1 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Security Deposit</span>
                  <span>₹{property.securityDeposit.toLocaleString('en-IN')} (Refundable)</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Brokerage Fee</span>
                  <span className="text-teal-600 font-bold">₹0 Free</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-teal-600/30 transition-all active:scale-95"
              >
                Schedule Visit Now
              </button>
            </form>

            {/* Host info card */}
            <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 flex items-center gap-3">
              <img
                src={property.host.avatar}
                alt={property.host.name}
                className="size-10 rounded-full object-cover border border-teal-500"
              />
              <div className="flex-1 min-w-0 text-xs">
                <div className="font-bold text-gray-900 dark:text-white truncate">
                  Managed by {property.host.name}
                </div>
                <div className="text-gray-400">Response time: {property.host.responseRate}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
