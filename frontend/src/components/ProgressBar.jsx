export default function ProgressBar({ meals }) {
  const total = meals.length;
  const completed = meals.filter((m) => m.is_completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (total === 0) return null;

  return (
    <div className="px-4 mb-4">
      <div className="neu-flat p-3" style={{ background: 'var(--bg-card)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black uppercase tracking-wider">
            Günlük İlerleme
          </span>
          <span
            className="text-xs font-black px-2 py-0.5 rounded border-2 border-[var(--border)]"
            style={{ background: percentage === 100 ? 'var(--bg-green)' : 'var(--bg-yellow)' }}
          >
            {completed}/{total} öğün
          </span>
        </div>
        <div className="h-4 rounded-md overflow-hidden border-3 border-[var(--border)]" style={{ background: 'var(--bg-base)' }}>
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${percentage}%`,
              background: percentage === 100 ? 'var(--bg-green)' : 'var(--bg-yellow)',
            }}
          />
        </div>
        {percentage === 100 && (
          <p className="text-center text-xs font-black uppercase tracking-wider mt-2 px-3 py-1 rounded border-2 border-[var(--border)] inline-block w-full" style={{ background: 'var(--bg-green)' }}>
            Harika! Planını tamamladın!
          </p>
        )}
      </div>
    </div>
  );
}
