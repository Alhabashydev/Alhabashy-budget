import { useLocation, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { navItems } from './navItems';
import { useTranslation } from '../../hooks/useBudgetApp';

export const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const item = navItems.find((entry) => entry.path === location.pathname) ?? navItems[0];

  return (
    <header className="sticky top-0 z-30 -mx-4 border-b border-app-line bg-app-bg/85 px-4 py-4 backdrop-blur-xl md:-mx-8 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-app-faint">{t('app.name')}</p>
          <h1 className="mt-1 text-xl font-semibold text-white md:text-2xl">{t(item.labelKey)}</h1>
        </div>
        <Button className="hidden md:inline-flex" variant="primary" onClick={() => navigate('/add')}>
          <Plus size={18} />
          {t('expense.addExpense')}
        </Button>
      </div>
    </header>
  );
};
