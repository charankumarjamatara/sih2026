import { FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X, UserCircle2, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../common/Logo';
import Button from '../ui/Button';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { useAuthStore } from '../../hooks/useAuthStore';

const Navbar: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, toggleLang } = useLanguageStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t(lang, 'Home', 'హోమ్'), path: '/' },
    { label: t(lang, 'Track Complaint', 'ఫిర్యాదు స్థితి'), path: '/track' },
    { label: t(lang, 'Dashboard', 'డ్యాష్‌బోర్డ్'), path: '/dashboard' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link to="/" className="relative z-10">
            <Logo className={isScrolled ? 'text-brand-primary' : 'text-white'} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-medium transition-colors hover:text-brand-accent ${
                    location.pathname === link.path 
                      ? 'text-brand-accent'
                      : isScrolled ? 'text-brand-text' : 'text-white/90'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4 border-l border-white/20 pl-4">
              <button
                onClick={toggleLang}
                className={`flex items-center gap-2 font-medium transition-colors hover:text-brand-accent ${
                  isScrolled ? 'text-brand-text-secondary' : 'text-white/80'
                }`}
              >
                <Globe className="w-4 h-4" />
                {lang === 'EN' ? 'తెలుగు' : 'English'}
              </button>

              <Link to="/report">
                <Button variant={isScrolled ? 'primary' : 'secondary'} size="sm">
                  {t(lang, 'Report Issue', 'సమస్యను నివేదించండి')}
                </Button>
              </Link>

              {isAuthenticated && user ? (
                <div className="flex items-center gap-4">
                  <div className={`flex items-center gap-2 ${isScrolled ? 'text-brand-text' : 'text-white'}`}>
                    <UserCircle2 className="w-5 h-5" />
                    <span className="text-sm font-semibold">{user.name}</span>
                  </div>
                  <button onClick={logout} className={`text-sm font-medium hover:text-brand-critical transition-colors ${isScrolled ? 'text-brand-text-secondary' : 'text-white/80'}`}>
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link to="/login">
                  <Button variant={isScrolled ? 'outline' : 'outline'} className={!isScrolled ? 'border-white/30 text-white hover:bg-white/10' : 'border-brand-text/20'} size="sm">
                    {t(lang, 'Sign In', 'సైన్ ఇన్')}
                  </Button>
                </Link>
              )}
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden relative z-10 p-2 -mr-2 ${
              isMobileMenuOpen 
                ? 'text-brand-text' 
                : isScrolled ? 'text-brand-text' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-4 pb-6 flex flex-col"
          >
            <nav className="flex flex-col gap-4 text-center text-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-4 rounded-xl font-medium text-brand-text hover:bg-brand-background active:bg-brand-background transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              
              <div className="h-px bg-brand-text/10 my-2" />
              
              <button
                onClick={toggleLang}
                className="flex items-center justify-center gap-2 p-4 rounded-xl font-medium text-brand-text-secondary hover:bg-brand-background transition-colors"
              >
                <Globe className="w-5 h-5" />
                {lang === 'EN' ? 'Switch to తెలుగు' : 'Switch to English'}
              </button>

              <Link to="/report" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full mt-2" size="lg">
                  {t(lang, 'Report Issue', 'సమస్యను నివేదించండి')}
                </Button>
              </Link>

              {isAuthenticated && user ? (
                <div className="flex flex-col gap-4 mt-2">
                  <div className="flex items-center justify-center gap-2 text-brand-primary font-semibold">
                    <UserCircle2 className="w-5 h-5" />
                    {user.name}
                  </div>
                  <Button variant="outline" className="w-full text-brand-critical border-brand-critical/20" onClick={() => { logout(); setIsMobileMenuOpen(false); }}>
                    <LogOut className="w-4 h-4 mr-2" />
                    {t(lang, 'Sign Out', 'సైన్ అవుట్')}
                  </Button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full mt-2 border-brand-text/20" size="lg">
                    {t(lang, 'Sign In', 'సైన్ ఇన్')}
                  </Button>
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
