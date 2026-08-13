import { FC, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Map as MapIcon, BarChart3, Settings, Bell, Search, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../../components/common/Logo';
import { cn } from '../../utils/cn';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Work Queue', path: '/dashboard/queue', icon: Settings },
    { name: 'Road Intelligence', path: '/dashboard/road-intelligence', icon: MapIcon },
    { name: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-brand-background flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-brand-text/5 fixed inset-y-0 z-10">
        <div className="p-6 border-b border-brand-text/5">
          <Logo />
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                  isActive 
                    ? "bg-brand-primary text-white shadow-sm" 
                    : "text-brand-text-secondary hover:bg-brand-text/5 hover:text-brand-text"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-white" : "text-brand-text-secondary")} />
                {item.name}
              </Link>
            );
          })}
        </div>
        
        <div className="p-4 border-t border-brand-text/5">
          <div className="flex items-center gap-3 px-4 py-3 bg-brand-background rounded-xl">
            <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-sm">
              AM
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-brand-text truncate">Admin User</p>
              <p className="text-xs text-brand-text-secondary truncate">Tadepalligudem</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-20 bg-white border-b border-brand-text/5 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-20">
          <div className="flex items-center gap-4 lg:hidden">
            <button className="p-2 -ml-2 text-brand-text-secondary hover:bg-brand-text/5 rounded-xl">
              <Menu className="w-6 h-6" />
            </button>
            <Logo iconOnly />
          </div>
          
          <h1 className="text-xl font-bold text-brand-text hidden lg:block">
            Municipal Operations Center
          </h1>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-secondary" />
              <input 
                type="text" 
                placeholder="Search complaints, wards..." 
                className="pl-10 pr-4 py-2 bg-brand-background rounded-full text-sm font-medium border border-transparent focus:border-brand-primary focus:bg-white transition-all outline-none w-64"
              />
            </div>
            
            <button className="relative p-2 text-brand-text-secondary hover:bg-brand-text/5 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-brand-critical rounded-full border-2 border-white" />
            </button>
          </div>
        </header>
        
        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
