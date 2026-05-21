import { NavLink } from 'react-router-dom';
import { navItems } from './navItems';
import { useTranslation } from '../../hooks/useBudgetApp';

export const MobileBottomNav = () => {
  const { t } = useTranslation();
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-6 rounded-2xl border border-app-line bg-app-panel/95 p-2 shadow-soft backdrop-blur-xl md:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium transition ${
                isActive ? 'bg-white/[0.07] text-white' : 'text-app-faint hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            <span className="max-w-full truncate">{t(item.labelKey)}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
