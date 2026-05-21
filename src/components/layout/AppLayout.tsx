import { Outlet, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { MobileBottomNav } from './MobileBottomNav';
import { Header } from './Header';
import { Button } from '../ui/Button';
import { Toast } from '../ui/Toast';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

export const AppLayout = () => {
  const navigate = useNavigate();
  const { toast } = useBudgetApp();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-app-bg text-white">
      <Sidebar />
      <main className="min-h-screen px-4 pb-28 md:ms-72 md:px-8 md:pb-10">
        <Header />
        <div className="mx-auto max-w-6xl py-6">
          <Outlet />
        </div>
      </main>
      <Button
        className="fixed bottom-24 end-5 z-40 h-14 w-14 rounded-full p-0 shadow-soft md:hidden"
        variant="primary"
        aria-label={t('expense.addExpense')}
        onClick={() => navigate('/add')}
      >
        <Plus size={22} />
      </Button>
      <MobileBottomNav />
      <Toast toast={toast} />
    </div>
  );
};
