export default function Header({ weekLabel, onPrevWeek, onNextWeek }) {
  return (
    <header className="sticky top-0 z-10 px-4 py-4" style={{ background: 'var(--bg-base)' }}>
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <button onClick={onPrevWeek} className="neu-button w-11 h-11 flex items-center justify-center font-black text-lg">
          &larr;
        </button>

        <div className="text-center">
          <h1 className="text-xl font-black uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Diyet Takip
          </h1>
          <p className="text-xs font-bold mt-0.5 px-3 py-0.5 inline-block rounded" style={{ background: 'var(--bg-yellow)', border: '2px solid var(--border)' }}>
            {weekLabel}
          </p>
        </div>

        <button onClick={onNextWeek} className="neu-button w-11 h-11 flex items-center justify-center font-black text-lg">
          &rarr;
        </button>
      </div>
    </header>
  );
}
