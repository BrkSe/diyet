import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import MealsPage from './pages/MealsPage';

const WaterPage = lazy(() => import('./pages/WaterPage'));
const WeightPage = lazy(() => import('./pages/WeightPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

function Loading() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="neu-flat p-6 text-center">
        <p className="text-sm font-black uppercase tracking-wider">Yükleniyor...</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen max-w-lg mx-auto">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<MealsPage />} />
            <Route path="/water" element={<WaterPage />} />
            <Route path="/weight" element={<WeightPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Suspense>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
