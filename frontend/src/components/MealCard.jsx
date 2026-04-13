import { useState } from 'react';

const MEAL_ICONS = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '🍎',
};

const MEAL_LABELS = {
  breakfast: 'KAHVALTI',
  lunch: 'ÖĞLE',
  dinner: 'AKŞAM',
  snack: 'ARA ÖĞÜN',
};

const MEAL_COLORS = {
  breakfast: 'var(--bg-yellow)',
  lunch: 'var(--bg-orange)',
  dinner: 'var(--bg-purple)',
  snack: 'var(--bg-pink)',
};

export default function MealCard({ meal, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(meal.title);
  const [editDesc, setEditDesc] = useState(meal.description || '');
  const [editCal, setEditCal] = useState(meal.calories || '');

  const handleSave = () => {
    onUpdate(meal.id, {
      title: editTitle,
      description: editDesc || null,
      calories: editCal ? Number(editCal) : null,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(meal.title);
    setEditDesc(meal.description || '');
    setEditCal(meal.calories || '');
    setIsEditing(false);
  };

  const inputClass = "w-full px-3 py-2 text-sm font-medium border-3 border-[var(--border)] rounded-lg outline-none bg-white focus:shadow-[2px_2px_0px_var(--shadow)] transition-shadow";

  return (
    <div className={`${meal.is_completed ? 'neu-pressed' : 'neu-flat'} p-4 transition-all duration-200`}>
      {isEditing ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{MEAL_ICONS[meal.meal_type]}</span>
            <span
              className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border-2 border-[var(--border)]"
              style={{ background: MEAL_COLORS[meal.meal_type] }}
            >
              {MEAL_LABELS[meal.meal_type]}
            </span>
          </div>
          <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className={inputClass} placeholder="Öğün adı" />
          <input type="text" value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className={inputClass} placeholder="Açıklama" />
          <input type="number" value={editCal} onChange={(e) => setEditCal(e.target.value)} className={inputClass} placeholder="Kalori" />
          <div className="flex gap-2">
            <button onClick={handleSave} className="neu-button py-2 px-4 text-sm font-black" style={{ background: 'var(--bg-green)' }}>
              KAYDET
            </button>
            <button onClick={handleCancel} className="neu-button py-2 px-4 text-sm font-bold">
              İPTAL
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(meal.id)}
            className={`neu-button flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-lg text-lg font-black ${
              meal.is_completed ? 'neu-button-active' : ''
            }`}
            style={meal.is_completed ? { background: 'var(--bg-green)' } : {}}
          >
            {meal.is_completed ? (
              <svg className="w-6 h-6 animate-check" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <span className="text-gray-300">&#x2714;</span>
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-lg">{MEAL_ICONS[meal.meal_type]}</span>
              <span
                className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border-2 border-[var(--border)]"
                style={{ background: MEAL_COLORS[meal.meal_type] }}
              >
                {MEAL_LABELS[meal.meal_type]}
              </span>
              {meal.calories && (
                <span className="text-[11px] font-bold ml-auto px-2 py-0.5 rounded border-2 border-[var(--border)]" style={{ background: 'var(--bg-blue)' }}>
                  {meal.calories} kcal
                </span>
              )}
            </div>
            <p className={`font-black text-base ${meal.is_completed ? 'line-through opacity-50' : ''}`}>
              {meal.title}
            </p>
            {meal.description && (
              <p className={`text-sm mt-1 font-medium ${meal.is_completed ? 'line-through opacity-40' : ''}`} style={{ color: 'var(--text-secondary)' }}>
                {meal.description}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => setIsEditing(true)}
              className="neu-button w-9 h-9 flex items-center justify-center text-sm"
              title="Düzenle"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(meal.id)}
              className="neu-button w-9 h-9 flex items-center justify-center text-sm"
              style={{ background: 'var(--bg-pink)' }}
              title="Sil"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
