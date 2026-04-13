import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchWeightLogs, addWeightLog, deleteWeightLog } from '../api';

function formatDateLocal() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function WeightPage() {
  const [logs, setLogs] = useState([]);
  const [weight, setWeight] = useState('');
  const [waist, setWaist] = useState('');
  const [hip, setHip] = useState('');
  const [showForm, setShowForm] = useState(false);

  const loadLogs = async () => {
    try {
      const data = await fetchWeightLogs();
      setLogs(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadLogs(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!weight) return;
    try {
      await addWeightLog({
        weight: Number(weight),
        waist: waist ? Number(waist) : null,
        hip: hip ? Number(hip) : null,
        logged_at: formatDateLocal(),
      });
      setWeight(''); setWaist(''); setHip('');
      setShowForm(false);
      await loadLogs();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteWeightLog(id);
      await loadLogs();
    } catch (err) {
      console.error(err);
    }
  };

  // Chart data (chronological)
  const chartData = [...logs].reverse().map((l) => {
    const [, m, d] = l.logged_at.split('-');
    return {
      date: `${d}/${m}`,
      kg: l.weight,
      bel: l.waist,
      kalca: l.hip,
    };
  });

  const inputClass = "w-full px-3 py-2.5 text-sm font-medium border-3 border-[var(--border)] rounded-lg outline-none bg-white focus:shadow-[2px_2px_0px_var(--shadow)] transition-shadow";

  const weightDiff = logs.length >= 2 ? (logs[0].weight - logs[logs.length - 1].weight).toFixed(1) : null;

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-xl font-black uppercase tracking-tight mb-4">Kilo & Ölçüler</h2>

      {/* Summary cards */}
      {logs.length > 0 && (
        <div className="flex gap-2 mb-4">
          <div className="neu-flat flex-1 p-3 text-center" style={{ background: 'var(--bg-blue)' }}>
            <p className="text-[10px] font-black uppercase">Şu an</p>
            <p className="text-xl font-black">{logs[0].weight} kg</p>
          </div>
          {weightDiff !== null && (
            <div className="neu-flat flex-1 p-3 text-center" style={{ background: Number(weightDiff) <= 0 ? 'var(--bg-green)' : 'var(--bg-pink)' }}>
              <p className="text-[10px] font-black uppercase">Değişim</p>
              <p className="text-xl font-black">{Number(weightDiff) > 0 ? '+' : ''}{weightDiff} kg</p>
            </div>
          )}
          <div className="neu-flat flex-1 p-3 text-center" style={{ background: 'var(--bg-yellow)' }}>
            <p className="text-[10px] font-black uppercase">Kayıt</p>
            <p className="text-xl font-black">{logs.length}</p>
          </div>
        </div>
      )}

      {/* Chart */}
      {chartData.length >= 2 && (
        <div className="neu-flat p-4 mb-4" style={{ background: 'var(--bg-card)' }}>
          <h3 className="text-xs font-black uppercase tracking-wider mb-3">Kilo Grafiği</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fontWeight: 700 }} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11, fontWeight: 700 }} width={35} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-card)',
                  border: '3px solid var(--border)',
                  borderRadius: 8,
                  boxShadow: '4px 4px 0px var(--shadow)',
                  fontWeight: 700,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="kg" stroke="#16A34A" strokeWidth={3} dot={{ r: 5, stroke: '#1a1a1a', strokeWidth: 2, fill: '#16A34A' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Waist/Hip chart */}
      {chartData.length >= 2 && chartData.some(d => d.bel || d.kalca) && (
        <div className="neu-flat p-4 mb-4" style={{ background: 'var(--bg-card)' }}>
          <h3 className="text-xs font-black uppercase tracking-wider mb-3">Ölçü Grafiği (cm)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fontWeight: 700 }} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11, fontWeight: 700 }} width={35} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-card)',
                  border: '3px solid var(--border)',
                  borderRadius: 8,
                  boxShadow: '4px 4px 0px var(--shadow)',
                  fontWeight: 700,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="bel" name="Bel" stroke="#FF8FAB" strokeWidth={3} dot={{ r: 4, stroke: '#1a1a1a', strokeWidth: 2, fill: '#FF8FAB' }} />
              <Line type="monotone" dataKey="kalca" name="Kalça" stroke="#C4B5FD" strokeWidth={3} dot={{ r: 4, stroke: '#1a1a1a', strokeWidth: 2, fill: '#C4B5FD' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Add form */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="neu-button w-full py-3 px-4 text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 mb-4"
          style={{ background: 'var(--bg-yellow)' }}
        >
          <span className="text-lg">+</span> Kayıt Ekle
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="neu-flat p-4 mb-4" style={{ background: 'var(--bg-card)' }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-black uppercase tracking-wider">Yeni Kayıt</h3>
            <button type="button" onClick={() => setShowForm(false)} className="neu-button w-8 h-8 flex items-center justify-center font-black text-xs">✕</button>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider block mb-1">Kilo (kg) *</label>
              <input type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} className={inputClass} placeholder="75.5" required autoFocus />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-[10px] font-black uppercase tracking-wider block mb-1">Bel (cm)</label>
                <input type="number" step="0.1" value={waist} onChange={(e) => setWaist(e.target.value)} className={inputClass} placeholder="80" />
              </div>
              <div className="flex-1">
                <label className="text-[10px] font-black uppercase tracking-wider block mb-1">Kalça (cm)</label>
                <input type="number" step="0.1" value={hip} onChange={(e) => setHip(e.target.value)} className={inputClass} placeholder="95" />
              </div>
            </div>
            <button type="submit" className="neu-button py-3 text-sm font-black uppercase tracking-wider" style={{ background: 'var(--bg-green)' }}>
              Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Logs list */}
      {logs.length > 0 && (
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider mb-3">Geçmiş Kayıtlar</h3>
          <div className="flex flex-col gap-2">
            {logs.map((log) => {
              const [y, m, d] = log.logged_at.split('-');
              return (
                <div key={log.id} className="neu-flat p-3 flex items-center justify-between" style={{ background: 'var(--bg-card)' }}>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold px-2 py-1 rounded border-2 border-[var(--border)]" style={{ background: 'var(--bg-blue)' }}>
                      {d}/{m}
                    </span>
                    <span className="font-black text-base">{log.weight} kg</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {log.waist && <span className="text-[11px] font-bold px-1.5 py-0.5 rounded border-2 border-[var(--border)]" style={{ background: 'var(--bg-pink)' }}>B:{log.waist}</span>}
                    {log.hip && <span className="text-[11px] font-bold px-1.5 py-0.5 rounded border-2 border-[var(--border)]" style={{ background: 'var(--bg-purple)' }}>K:{log.hip}</span>}
                    <button onClick={() => handleDelete(log.id)} className="neu-button w-8 h-8 flex items-center justify-center text-xs" style={{ background: 'var(--bg-pink)' }}>🗑️</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {logs.length === 0 && !showForm && (
        <div className="neu-flat p-6 text-center" style={{ background: 'var(--bg-yellow)' }}>
          <p className="text-3xl mb-2">⚖️</p>
          <p className="text-sm font-black uppercase">Henüz kayıt yok</p>
          <p className="text-xs font-medium mt-1" style={{ color: 'var(--text-secondary)' }}>İlk kilo kaydını ekleyerek başla</p>
        </div>
      )}
    </div>
  );
}
