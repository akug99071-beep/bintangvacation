interface FilterBarProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
}

const cities = [
  { value: 'all', label: 'Semua Kota', icon: '🗺️' },
  { value: 'jakarta', label: 'Jakarta', icon: '🏙️' },
  { value: 'bandung', label: 'Bandung', icon: '🏔️' },
  { value: 'yogyakarta', label: 'Yogyakarta', icon: '🏛️' },
  { value: 'malang', label: 'Malang', icon: '🌄' },
];

export default function FilterBar({ selectedCity, onCityChange }: FilterBarProps) {
  return (
    <div className="bg-surface-container-lowest rounded-md p-4 shadow-card">
      <div className="flex flex-wrap gap-3">
        {cities.map((city) => (
          <button
            key={city.value}
            onClick={() => onCityChange(city.value)}
            className={`px-4 py-2 rounded-full font-body text-body-md font-semibold transition-state-change ${
              selectedCity === city.value
                ? 'bg-primary text-on-primary'
                : 'bg-secondary-container text-on-secondary-container hover:bg-surface-container-high'
            }`}
          >
            <span className="mr-2">{city.icon}</span>
            {city.label}
          </button>
        ))}
      </div>
    </div>
  );
}
