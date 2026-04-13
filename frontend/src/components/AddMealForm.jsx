import { useState } from 'react';

const MEAL_TYPES = [
  { value: 'breakfast', label: 'Kahvaltı', icon: '🌅', color: 'var(--bg-yellow)' },
  { value: 'lunch', label: 'Öğle', icon: '☀️', color: 'var(--bg-orange)' },
  { value: 'dinner', label: 'Akşam', icon: '🌙', color: 'var(--bg-purple)' },
  { value: 'snack', label: 'Ara Öğün', icon: '🍎', color: 'var(--bg-pink)' },
];

export default function AddMealForm({ onAdd, dayOfWeek }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mealType, setMealType] = useState('breakfast');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [calories, setCalories] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      day_of_week: dayOfWeek,
      meal_type: mealType,
      title: title.trim(),
      description: description.trim() || null,
      calories: calories ? Number(calories) : null,
    });

    setTitle('');
    setDescription('');
    setCalories('');
    setIsOpen(false);
  };

  const inputClass = "w-full px-3 py-2.5 text-sm font-medium border-3 border-[var(--border)] rounded-lg outline-none bg-white focus:shadow-[2px_2px_0px_var(--shadow)] transition-shadow";

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="neu-button w-full py-3 px-4 text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2"
        style={{ background: 'var(--bg-yellow)' }}
      >
        <span className="text-lg">+</span>
        Öğün Ekle
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="neu-flat p-4" style={{ background: 'var(--bg-card)' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-black text-sm uppercase tracking-wider">
          Yeni Öğün
        </h3>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="neu-button w-8 h-8 flex items-center justify-center font-black text-xs"
        >
          ✕
        </button>
      </div>

      {/* Meal type selector */}
      <div className="flex gap-1.5 mb-4">
        {MEAL_TYPES.map((type) => (
          <button
            key={type.value}
            type="button"
            onClick={() => setMealType(type.value)}
            className={`flex-1 py-2 px-1 text-[11px] font-black uppercase flex flex-col items-center gap-1 rounded-lg border-3 border-[var(--border)] cursor-pointer transition-all duration-100 ${
              mealType === type.value
                ? 'shadow-[2px_2px_0px_var(--shadow)] translate-x-[1px] translate-y-[1px]'
                : 'shadow-[3px_3px_0px_var(--shadow)]'
            }`}
            style={{
              background: mealType === type.value ? type.color : 'var(--bg-card)',
            }}
          >
            <span className="text-base">{type.icon}</span>
            <span>{type.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} placeholder="Öğün adı *" required autoFocus />
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} placeholder="Açıklama (opsiyonel)" />
        <input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} className={inputClass} placeholder="Kalori (opsiyonel)" min="0" />
        <button
          type="submit"
          className="neu-button py-3 px-4 text-sm font-black uppercase tracking-wider"
          style={{ background: 'var(--bg-green)' }}
        >
          Öğün Ekle
        </button>
      </div>
    </form>
  );
}
