const DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
const DAYS_FULL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

const DAY_COLORS = [
  'var(--bg-blue)',
  'var(--bg-purple)',
  'var(--bg-pink)',
  'var(--bg-orange)',
  'var(--bg-yellow)',
  'var(--bg-green)',
  'var(--bg-blue)',
];

export default function DaySelector({ selectedDay, onSelectDay, weekStart }) {
  const getDateForDay = (dayIndex) => {
    const [y, m, d] = weekStart.split('-').map(Number);
    const date = new Date(y, m - 1, d + dayIndex);
    return date.getDate();
  };

  return (
    <div className="px-3 py-3">
      <div className="flex gap-1.5 justify-between">
        {DAYS.map((day, index) => (
          <button
            key={index}
            onClick={() => onSelectDay(index)}
            className={`flex flex-col items-center py-2 px-1 flex-1 min-w-0 rounded-lg border-3 border-[var(--border)] cursor-pointer transition-all duration-100 font-bold ${
              selectedDay === index
                ? 'shadow-[2px_2px_0px_var(--shadow)] translate-x-[1px] translate-y-[1px]'
                : 'shadow-[3px_3px_0px_var(--shadow)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_var(--shadow)]'
            }`}
            style={{
              background: selectedDay === index ? DAY_COLORS[index] : 'var(--bg-card)',
            }}
          >
            <span className="text-[10px] font-black uppercase">{day}</span>
            <span className="text-base font-black mt-0.5">{getDateForDay(index)}</span>
          </button>
        ))}
      </div>
      <p className="text-center mt-3 text-sm font-black uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
        {DAYS_FULL[selectedDay]}
      </p>
    </div>
  );
}
