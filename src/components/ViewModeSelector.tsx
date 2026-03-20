import { ViewMode } from '../types';

interface ViewModeSelectorProps {
  activeMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

function ViewModeSelector({ activeMode, onModeChange }: ViewModeSelectorProps) {
  const modes: { value: ViewMode; label: string }[] = [
    { value: 'categories', label: 'Categories' },
    { value: 'posters', label: 'Posters' },
    { value: 'tags', label: 'Tags' },
    { value: 'date', label: 'Date' },
  ];

  return (
    <div className="flex gap-3">
      {modes.map((mode) => (
        <button
          key={mode.value}
          onClick={() => onModeChange(mode.value)}
          className={`px-8 py-3 rounded-xl font-semibold text-lg transition-all ${
            activeMode === mode.value
              ? 'bg-blue-600 text-white shadow-lg transform scale-105'
              : 'bg-white/60 text-gray-700 hover:bg-white/80 hover:shadow-md'
          }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}

export default ViewModeSelector;
