import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', icon: '🍽️', label: 'Öğünler' },
  { to: '/water', icon: '💧', label: 'Su' },
  { to: '/weight', icon: '⚖️', label: 'Kilo' },
  { to: '/settings', icon: '⚙️', label: 'Ayarlar' },
];

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t-3 border-[var(--border)]"
      style={{ background: 'var(--bg-card)' }}
    >
      <div className="max-w-lg mx-auto flex">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2.5 gap-0.5 text-center transition-all duration-100 border-r-3 last:border-r-0 border-[var(--border)] ${
                isActive ? 'font-black' : 'opacity-60'
              }`
            }
            style={({ isActive }) => ({
              background: isActive ? 'var(--bg-yellow)' : 'transparent',
            })}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[10px] font-black uppercase tracking-wider">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
