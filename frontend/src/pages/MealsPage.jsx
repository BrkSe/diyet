import { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import DaySelector from '../components/DaySelector';
import MealCard from '../components/MealCard';
import AddMealForm from '../components/AddMealForm';
import ProgressBar from '../components/ProgressBar';
import { fetchWeeklyPlan, createMeal, toggleMeal, deleteMeal, updateMeal } from '../api';

function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function getWeekLabel(weekStart) {
  const start = parseDate(weekStart);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  return `${start.getDate()} ${months[start.getMonth()]} - ${end.getDate()} ${months[end.getMonth()]}`;
}

export default function MealsPage() {
  const [weekStart, setWeekStart] = useState(() => formatDate(getMonday(new Date())));
  const [selectedDay, setSelectedDay] = useState(() => {
    const today = new Date().getDay();
    return today === 0 ? 6 : today - 1;
  });
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPlan = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchWeeklyPlan(weekStart);
      setPlan(data);
    } catch (err) {
      console.error('Failed to load plan:', err);
    } finally {
      setLoading(false);
    }
  }, [weekStart]);

  useEffect(() => { loadPlan(); }, [loadPlan]);

  const handlePrevWeek = () => {
    const date = parseDate(weekStart);
    date.setDate(date.getDate() - 7);
    setWeekStart(formatDate(date));
  };

  const handleNextWeek = () => {
    const date = parseDate(weekStart);
    date.setDate(date.getDate() + 7);
    setWeekStart(formatDate(date));
  };

  const handleAddMeal = async (mealData) => {
    if (!plan) return;
    await createMeal(plan.id, mealData);
    await loadPlan();
  };

  const handleToggle = async (mealId) => {
    await toggleMeal(mealId);
    await loadPlan();
  };

  const handleDelete = async (mealId) => {
    await deleteMeal(mealId);
    await loadPlan();
  };

  const handleUpdate = async (mealId, data) => {
    await updateMeal(mealId, data);
    await loadPlan();
  };

  const todayMeals = plan?.meals?.filter((m) => m.day_of_week === selectedDay) || [];
  const totalCalories = todayMeals.reduce((sum, m) => sum + (m.calories || 0), 0);
  const completedCalories = todayMeals.filter((m) => m.is_completed).reduce((sum, m) => sum + (m.calories || 0), 0);

  return (
    <>
      <Header weekLabel={getWeekLabel(weekStart)} onPrevWeek={handlePrevWeek} onNextWeek={handleNextWeek} />

      <DaySelector selectedDay={selectedDay} onSelectDay={setSelectedDay} weekStart={weekStart} />

      <ProgressBar meals={todayMeals} />

      {totalCalories > 0 && (
        <div className="px-4 mb-4">
          <div className="neu-flat p-3 flex items-center justify-center gap-0">
            <div className="text-center flex-1 py-1">
              <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Toplam</p>
              <p className="text-sm font-black">{totalCalories} kcal</p>
            </div>
            <div className="w-[3px] h-10 rounded" style={{ background: 'var(--border)' }} />
            <div className="text-center flex-1 py-1">
              <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Tüketilen</p>
              <p className="text-sm font-black" style={{ color: 'var(--green-primary)' }}>{completedCalories} kcal</p>
            </div>
            <div className="w-[3px] h-10 rounded" style={{ background: 'var(--border)' }} />
            <div className="text-center flex-1 py-1">
              <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Kalan</p>
              <p className="text-sm font-black">{totalCalories - completedCalories} kcal</p>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 pb-24">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="neu-flat p-6 text-center">
              <p className="text-sm font-black uppercase tracking-wider">Yükleniyor...</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {todayMeals.length === 0 && (
              <div className="neu-flat p-6 text-center" style={{ background: 'var(--bg-yellow)' }}>
                <p className="text-3xl mb-2">🥗</p>
                <p className="text-sm font-black uppercase tracking-wider">Henüz öğün eklenmemiş</p>
              </div>
            )}
            {todayMeals.map((meal) => (
              <MealCard key={meal.id} meal={meal} onToggle={handleToggle} onDelete={handleDelete} onUpdate={handleUpdate} />
            ))}
            <AddMealForm onAdd={handleAddMeal} dayOfWeek={selectedDay} />
          </div>
        )}
      </div>
    </>
  );
}
