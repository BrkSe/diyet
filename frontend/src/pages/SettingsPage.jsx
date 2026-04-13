import { useState, useEffect } from 'react';
import { fetchReminders, saveReminder, toggleReminder, deleteReminder } from '../api';

const MEAL_REMINDERS = [
  { type: 'breakfast', label: 'Kahvaltı', icon: '🌅', defaultTime: '08:00', color: 'var(--bg-yellow)' },
  { type: 'lunch', label: 'Öğle Yemeği', icon: '☀️', defaultTime: '12:30', color: 'var(--bg-orange)' },
  { type: 'dinner', label: 'Akşam Yemeği', icon: '🌙', defaultTime: '19:00', color: 'var(--bg-purple)' },
  { type: 'snack', label: 'Ara Öğün', icon: '🍎', defaultTime: '15:30', color: 'var(--bg-pink)' },
  { type: 'water', label: 'Su Hatırlatma', icon: '💧', defaultTime: '10:00', color: 'var(--bg-blue)' },
];

export default function SettingsPage() {
  const [reminders, setReminders] = useState([]);
  const [notifPermission, setNotifPermission] = useState('default');

  const loadReminders = async () => {
    try {
      const data = await fetchReminders();
      setReminders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadReminders();
    if ('Notification' in window) {
      setNotifPermission(Notification.permission);
    }
  }, []);

  const requestNotifPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotifPermission(permission);
      if (permission === 'granted') {
        new Notification('Diyet Takip', { body: 'Bildirimler aktif! Öğün hatırlatmaları alacaksın.' });
      }
    }
  };

  const handleSave = async (mealType, time) => {
    try {
      await saveReminder({ meal_type: mealType, time });
      await loadReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleReminder(id);
      await loadReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReminder(id);
      await loadReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const getReminderForType = (type) => reminders.find((r) => r.meal_type === type);

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-xl font-black uppercase tracking-tight mb-4">Ayarlar</h2>

      {/* Notification permission */}
      <div className="neu-flat p-4 mb-4" style={{ background: 'var(--bg-card)' }}>
        <h3 className="text-xs font-black uppercase tracking-wider mb-3">Bildirimler</h3>
        {notifPermission === 'granted' ? (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border-2 border-[var(--border)]" style={{ background: 'var(--bg-green)' }}>
            <span>✅</span>
            <span className="text-sm font-bold">Bildirimler aktif</span>
          </div>
        ) : notifPermission === 'denied' ? (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border-2 border-[var(--border)]" style={{ background: 'var(--bg-pink)' }}>
            <span>🚫</span>
            <span className="text-sm font-bold">Bildirimler engellendi - tarayıcı ayarlarından açın</span>
          </div>
        ) : (
          <button
            onClick={requestNotifPermission}
            className="neu-button w-full py-3 text-sm font-black uppercase tracking-wider"
            style={{ background: 'var(--bg-yellow)' }}
          >
            🔔 Bildirimleri Aç
          </button>
        )}
      </div>

      {/* Meal reminders */}
      <div className="neu-flat p-4 mb-4" style={{ background: 'var(--bg-card)' }}>
        <h3 className="text-xs font-black uppercase tracking-wider mb-3">Öğün Hatırlatıcıları</h3>
        <div className="flex flex-col gap-2">
          {MEAL_REMINDERS.map((meal) => {
            const reminder = getReminderForType(meal.type);
            return (
              <div
                key={meal.type}
                className="flex items-center gap-3 p-3 rounded-lg border-3 border-[var(--border)]"
                style={{ background: reminder?.is_active ? meal.color : 'var(--bg-base)' }}
              >
                <span className="text-xl">{meal.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-black">{meal.label}</p>
                </div>
                <input
                  type="time"
                  defaultValue={reminder?.time || meal.defaultTime}
                  onBlur={(e) => handleSave(meal.type, e.target.value)}
                  className="px-2 py-1 text-sm font-bold border-2 border-[var(--border)] rounded bg-white outline-none w-24 text-center"
                />
                {reminder ? (
                  <button
                    onClick={() => handleToggle(reminder.id)}
                    className={`neu-button w-10 h-10 flex items-center justify-center text-sm font-black ${reminder.is_active ? '' : 'opacity-50'}`}
                    style={{ background: reminder.is_active ? 'var(--bg-green)' : 'var(--bg-base)' }}
                  >
                    {reminder.is_active ? '🔔' : '🔕'}
                  </button>
                ) : (
                  <button
                    onClick={() => handleSave(meal.type, meal.defaultTime)}
                    className="neu-button w-10 h-10 flex items-center justify-center text-sm"
                    style={{ background: 'var(--bg-yellow)' }}
                  >
                    +
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* App info */}
      <div className="neu-flat p-4 text-center" style={{ background: 'var(--bg-yellow)' }}>
        <p className="text-sm font-black uppercase">Diyet Takip v1.0</p>
        <p className="text-xs font-medium mt-1" style={{ color: 'var(--text-secondary)' }}>Sağlıklı yaşam için ilk adım</p>
      </div>
    </div>
  );
}
