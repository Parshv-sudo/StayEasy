import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './src/context/ThemeContext';
import { MainLayout } from './src/layouts/MainLayout';
import { HomePage } from './src/pages/HomePage';
import { ExplorePage } from './src/pages/ExplorePage';
import { PropertyDetailPage } from './src/pages/PropertyDetailPage';

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}