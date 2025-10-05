// src/components/ProductFilters.tsx
// dropdown version
'use client';

import { useState } from 'react';
import { trackFilterSelection, trackInteraction } from '@/personalization/interactionTracker';

interface ProductFiltersProps {
  onFiltersChange?: (filters: {
    theme?: string;
    emotion?: string;
    compatibility?: string;
    priceTier?: string;
    hasMinifigs?: boolean; // Change from minifig to hasMinifigs
  }) => void;
  className?: string;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({ 
  onFiltersChange, 
  className = '' 
}) => {
  const [selectedTheme, setSelectedTheme] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState('');
  const [selectedCompatibility, setSelectedCompatibility] = useState('');
  const [selectedPriceTier, setSelectedPriceTier] = useState('');
  const [selectedMinifig, setSelectedMinifig] = useState('');

  const handleFilterChange = () => {
    const newFilters = {
      theme: selectedTheme || undefined,
      emotion: selectedEmotion || undefined,
      compatibility: selectedCompatibility || undefined,
      priceTier: selectedPriceTier || undefined,
      hasMinifigs: selectedMinifig ? selectedMinifig === 'yes' : undefined
    };
    
    trackFilterSelection(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleThemeChange = (theme: string) => {
    setSelectedTheme(theme);
    handleFilterChange();
  };

  const handleEmotionChange = (emotion: string) => {
    setSelectedEmotion(emotion);
    handleFilterChange();
  };

  const handleCompatibilityChange = (compatibility: string) => {
    setSelectedCompatibility(compatibility);
    handleFilterChange();
  };

  const handlePriceTierChange = (tier: string) => {
    setSelectedPriceTier(tier);
    handleFilterChange();
  };

  const handleMinifigChange = (hasMinifig: string) => {
    setSelectedMinifig(hasMinifig);
    handleFilterChange();
  };

  const handleClearFilters = () => {
    setSelectedTheme('');
    setSelectedEmotion('');
    setSelectedCompatibility('');
    setSelectedPriceTier('');
    setSelectedMinifig('');
    
    trackInteraction('filters_cleared', {});
    onFiltersChange?.({});
  };

  return (
    <div className={`bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 ${className}`}>
      <h2 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Filter Products</h2>
      
      <div className="space-y-4">
        {/* Theme Filter */}
        <div>
          <label htmlFor="theme-filter" className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            Theme
          </label>
          <select 
            id="theme-filter"
            value={selectedTheme}
            onChange={(e) => handleThemeChange(e.target.value)}
            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
          >
            <option value="">All Themes</option>
            <option value="architecture">Architecture</option>
            <option value="cozy">Cozy</option>
            <option value="fantasy">Fantasy</option>
            <option value="food">Food</option> {/* Add this line */}
            <option value="historical">Historical</option>
            <option value="nature">Nature</option>
            <option value="rural">Rural</option>
            <option value="sci-fi">Sci-Fi</option>
            <option value="Urban">Urban</option>
            <option value="vehicle">Vehicle</option>
          </select>
        </div>

        {/* Emotion Filter */}
        <div>
          <label htmlFor="emotion-filter" className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            Feel
          </label>
          <select 
            id="emotion-filter"
            value={selectedEmotion}
            onChange={(e) => handleEmotionChange(e.target.value)}
            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
          >
            <option value="">All Emotions</option>
            <option value="adventurous">Adventurous</option>
            <option value="nostalgic">Nostalgic</option>
            <option value="relaxing">Relaxing</option>
            <option value="challenging">Challenging</option>
            <option value="satisfying">Satisfying</option>
          </select>
        </div>

        {/* Compatibility Filter */}
        <div>
          <label htmlFor="compatibility-filter" className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            Compatibility
          </label>
          <select 
            id="compatibility-filter"
            value={selectedCompatibility}
            onChange={(e) => handleCompatibilityChange(e.target.value)}
            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
          >
            <option value="">All Types</option>
            <option value="LEGO-compatible">LEGO Compatible</option>
            <option value="Lumibricks-compatible">Lumibricks Compatible</option>
            <option value="micro-blocks">Micro Blocks</option>
            <option value="nanoblocks">Nano Blocks</option>
            <option value="standard-blocks">Standard Blocks</option>
          </select>
        </div>

        {/* Price Tier Filter */}
        <div>
          <label htmlFor="price-tier-filter" className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            Price Range
          </label>
          <select 
            id="price-tier-filter"
            value={selectedPriceTier}
            onChange={(e) => handlePriceTierChange(e.target.value)}
            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
          >
            <option value="">All Price Ranges</option>
            <option value="budget">Budget</option>
            <option value="midrange">Mid-Range</option>
            <option value="premium">Premium</option>
          </select>
        </div>

        {/* Minifig Filter */}
        <div>
          <label htmlFor="minifig-filter" className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            Includes Minifigs
          </label>
          <select 
            id="minifig-filter"
            value={selectedMinifig}
            onChange={(e) => handleMinifigChange(e.target.value)}
            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
          >
            <option value="">All Options</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>

      {/* Clear Filters Button */}
      <div className="mt-6">
        <button 
          onClick={handleClearFilters}
          className="w-full px-4 py-2 rounded-md text-sm font-medium bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600 transition-colors"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default ProductFilters;