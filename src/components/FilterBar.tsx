// src/components/FilterBar.tsx
// button version - this is what your shop uses)

'use client';

interface FilterBarProps {
  selectedTheme: string | null;
  setSelectedTheme: (value: string | null) => void;
  selectedEmotion: string | null;
  setSelectedEmotion: (value: string | null) => void;
  selectedCompatibility: string | null;
  setSelectedCompatibility: (value: string | null) => void;
  selectedPriceTier: string | null;
  setSelectedPriceTier: (value: string | null) => void;
  selectedMinifig: boolean | null;
  setSelectedMinifig: (value: boolean | null) => void;
}

export default function FilterBar({
  selectedTheme,
  setSelectedTheme,
  selectedEmotion,
  setSelectedEmotion,
  selectedCompatibility,
  setSelectedCompatibility,
  selectedPriceTier,
  setSelectedPriceTier,
  selectedMinifig,
  setSelectedMinifig,
}: FilterBarProps) {
  // Common themes for building sets
  const themeOptions = ['architecture', 'cozy', 'fantasy', 'food', 'historical', 'nature', 'rural', 'sci-fi', 'urban', 'vehicle'];
  
  // Emotion options
  const emotionOptions = ['adventurous', 'challenging', 'creative', 'nostalgic', 'relaxing', 'satisfying'];
  
  // Compatibility options
  const compatibilityOptions = ['LEGO-compatible', 'Lumibricks-compatible', 'micro-blocks', 'nanoblocks', 'standard-blocks'];
  
  // Price tiers
  const priceTierOptions = ['budget', 'midrange', 'premium'];

  return (
    <div className="mb-8 p-6 bg-slate-50 dark:bg-slate-800 rounded-lg">
      {/* Theme Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">Theme</h3>
        <div className="flex flex-wrap gap-2">
          {themeOptions.map((theme) => (
            <button
              key={theme}
              onClick={() => setSelectedTheme(theme === selectedTheme ? null : theme)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedTheme === theme
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-slate-700 dark:text-white dark:border-slate-600 dark:hover:bg-slate-600'
              } border`}
            >
              {theme}
            </button>
          ))}
        </div>
      </div>

      {/* Emotion Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">Feel</h3>
        <div className="flex flex-wrap gap-2">
          {emotionOptions.map((emotion) => (
            <button
              key={emotion}
              onClick={() => setSelectedEmotion(emotion === selectedEmotion ? null : emotion)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedEmotion === emotion
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-slate-700 dark:text-white dark:border-slate-600 dark:hover:bg-slate-600'
              } border`}
            >
              {emotion}
            </button>
          ))}
        </div>
      </div>

      {/* Compatibility Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">Compatibility</h3>
        <div className="flex flex-wrap gap-2">
          {compatibilityOptions.map((compatibility) => (
            <button
              key={compatibility}
              onClick={() => setSelectedCompatibility(compatibility === selectedCompatibility ? null : compatibility)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedCompatibility === compatibility
                  ? 'bg-yellow-600 text-white border-yellow-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-slate-700 dark:text-white dark:border-slate-600 dark:hover:bg-slate-600'
              } border`}
            >
              {compatibility.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Price Tier Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">Price Range</h3>
        <div className="flex flex-wrap gap-2">
          {priceTierOptions.map((tier) => (
            <button
              key={tier}
              onClick={() => setSelectedPriceTier(tier === selectedPriceTier ? null : tier)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedPriceTier === tier
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-slate-700 dark:text-white dark:border-slate-600 dark:hover:bg-slate-600'
              } border`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Minifig Filter */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">Includes Minifigs</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedMinifig(selectedMinifig === true ? null : true)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedMinifig === true
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-slate-700 dark:text-white dark:border-slate-600 dark:hover:bg-slate-600'
            } border`}
          >
            Yes
          </button>
          <button
            onClick={() => setSelectedMinifig(selectedMinifig === false ? null : false)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedMinifig === false
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-slate-700 dark:text-white dark:border-slate-600 dark:hover:bg-slate-600'
            } border`}
          >
            No
          </button>
        </div>
      </div>

      {/* Clear Filters Button */}
      {(selectedTheme || selectedEmotion || selectedCompatibility || selectedPriceTier || selectedMinifig !== null) && (
        <button
          onClick={() => {
            setSelectedTheme(null);
            setSelectedEmotion(null);
            setSelectedCompatibility(null);
            setSelectedPriceTier(null);
            setSelectedMinifig(null);
          }}
          className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600 transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );
}