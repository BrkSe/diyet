import { useState, useEffect } from 'react';
import { fetchWater, addWater, undoWater } from '../api';

const GOAL = 2500; // ml
const GLASS_SIZES = [
  { amount: 200, label: '200ml', icon: '🥛' },
  { amount: 250, label: '250ml', icon: '🥤' },
  { amount: 330, label: '330ml', icon: '🧃' },
  { amount: 500, label: '500ml', icon: '🍶' },
];

function formatDateLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function WaterPage() {
  const [total, setTotal] = useState(0);
  const [logs, setLogs] = useState([]);
  const [today] = useState(formatDateLocal);

  const loadWater = async () => {
    try {
      const data = await fetchWater(today);
      setTotal(data.total);
      setLogs(data.logs);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadWater(); }, []);

  const handleAdd = async (amount) => {
    try {
      const data = await addWater(amount, today);
      setTotal(data.total);
      await loadWater();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUndo = async () => {
    if (logs.length === 0) return;
    try {
      const data = await undoWater(today);
      setTotal(data.total);
      await loadWater();
    } catch (err) {
      console.error(err);
    }
  };

  const percentage = Math.min(100, Math.round((total / GOAL) * 100));
  const glasses = Math.floor(total / 250);

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-xl font-black uppercase tracking-tight mb-4">Su Takibi</h2>

      {/* Water visual */}
      <div className="neu-flat p-5 mb-4 text-center" style={{ background: 'var(--bg-card)' }}>
        <div className="text-5xl mb-2">💧</div>
        <p className="text-3xl font-black">{total} ml</p>
        <p className="text-xs font-bold mt-1" style={{ color: 'var(--text-secondary)' }}>/ {GOAL} ml hedef</p>

        {/* Progress bar */}
        <div className="mt-4 h-6 rounded-lg overflow-hidden border-3 border-[var(--border)]" style={{ background: 'var(--bg-base)' }}>
          <div
            className="h-full transition-all duration-500 ease-out flex items-center justify-center"
            style={{
              width: `${percentage}%`,
              background: percentage >= 100 ? 'var(--bg-green)' : 'var(--bg-blue)',
            }}
          >
            {percentage > 15 && <span className="text-[11px] font-black">%{percentage}</span>}
          </div>
        </div>

        {/* Glass visualization */}
        <div className="flex justify-center gap-1 mt-3 flex-wrap">
          {Array.from({ length: Math.min(10, Math.ceil(GOAL / 250)) }).map((_, i) => (
            <div
              key={i}
              className="w-6 h-8 rounded border-2 border-[var(--border)] transition-all duration-300"
              style={{
                background: i < glasses ? 'var(--bg-blue)' : 'var(--bg-base)',
              }}
            />
          ))}
        </div>
        <p className="text-[10px] font-bold mt-2" style={{ color: 'var(--text-secondary)' }}>
          {glasses} / {Math.ceil(GOAL / 250)} bardak
        </p>

        {percentage >= 100 && (
          <div className="mt-3 px-3 py-1.5 rounded-lg border-3 border-[var(--border)] inline-block" style={{ background: 'var(--bg-green)' }}>
            <p className="text-xs font-black uppercase">Günlük hedefine ulaştın!</p>
          </div>
        )}
      </div>

      {/* Quick add buttons */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {GLASS_SIZES.map((size) => (
          <button
            key={size.amount}
            onClick={() => handleAdd(size.amount)}
            className="neu-button py-3 px-3 flex items-center justify-center gap-2 text-sm font-black"
            style={{ background: 'var(--bg-blue)' }}
          >
            <span className="text-xl">{size.icon}</span>
            {size.label}
          </button>
        ))}
      </div>

      {/* Undo */}
      {logs.length > 0 && (
        <button
          onClick={handleUndo}
          className="neu-button w-full py-2.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 mb-4"
          style={{ background: 'var(--bg-pink)' }}
        >
          ↩ Son Eklemeyi Geri Al
        </button>
      )}

      {/* Today's log */}
      {logs.length > 0 && (
        <div className="neu-flat p-4" style={{ background: 'var(--bg-card)' }}>
          <h3 className="text-xs font-black uppercase tracking-wider mb-3">Bugünün Kayıtları</h3>
          <div className="flex flex-wrap gap-1.5">
            {logs.map((log, i) => (
              <span
                key={log.id}
                className="text-[11px] font-bold px-2 py-1 rounded border-2 border-[var(--border)]"
                style={{ background: 'var(--bg-blue)' }}
              >
                {log.amount}ml
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
