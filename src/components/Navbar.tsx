import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Highlights', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 150;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'py-3 backdrop-blur-xl bg-background/70 border-b border-white/[0.06] dark:border-white/[0.04]'
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto px-[5.5vw] flex items-center justify-between">
        {/* Brand — italic serif like reference */}
        <button
          onClick={() => scrollToSection('#home')}
          className="group cursor-pointer flex-shrink-0"
          aria-label="Go to home"
        >
          <span
            className="text-[clamp(1.8rem,2.6vw,2.6rem)] leading-none text-foreground dark:text-[#eef2ff]"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontWeight: 400,
              textShadow: theme === 'dark' ? '0 0 18px rgba(116,157,255,0.65)' : 'none',
              transition: 'text-shadow 0.3s',
              letterSpacing: '-0.02em',
            }}
          >
            BM
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-[clamp(1.2rem,2.7vw,3rem)]">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={cn(
                  'relative py-3 cursor-pointer transition-colors duration-250',
                  'text-[clamp(0.75rem,0.9vw,0.95rem)] font-normal tracking-[-0.02em]',
                  isActive
                    ? 'text-[#f5f7ff] dark:text-[#f5f7ff]'
                    : 'text-slate-600 dark:text-[#e7ebfac7] hover:text-slate-900 dark:hover:text-[#f5f7ff]'
                )}
                style={{ fontFamily: 'Manrope, system-ui, sans-serif' }}
              >
                {item.name}
                {/* Active underline glow — reference style */}
                {isActive && (
                  <motion.div
                    layoutId="nav-active-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                    style={{
                      background: '#8db6ff',
                      boxShadow: '0 0 12px #659cff',
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-250',
              'border border-white/10 dark:border-white/10',
              'text-slate-600 dark:text-[#8f919d] hover:text-slate-900 dark:hover:text-[#f2f2f5]',
              'hover:bg-white/10 dark:hover:bg-white/[0.06]'
            )}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Hire Me — pill border CTA matching reference */}
          <button
            onClick={() => scrollToSection('#contact')}
            className="btn-pill-outline cursor-pointer flex items-center gap-2 px-5 py-2 text-[0.78rem] font-medium"
            style={{ fontFamily: 'Manrope, system-ui, sans-serif' }}
          >
            <span>Let's Talk</span>
            <span className="text-[#8db6ff]">↗</span>
          </button>
        </div>

        {/* Mobile triggers */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer text-slate-600 dark:text-[#8f919d] hover:text-slate-900 dark:hover:text-[#f2f2f5] transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer border border-white/10 text-slate-700 dark:text-[#8f919d] hover:text-slate-900 dark:hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="lg:hidden mx-4 mt-3 p-4 glass-panel rounded-2xl border border-white/[0.08] shadow-2xl space-y-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={cn(
                    'block w-full text-left px-4 py-2.5 text-sm rounded-xl transition-all cursor-pointer',
                    isActive
                      ? 'text-[#f5f7ff] bg-[rgba(122,135,255,0.12)] border border-[rgba(190,202,255,0.2)]'
                      : 'text-slate-600 dark:text-[#aeb0bb] hover:bg-white/[0.04] dark:hover:bg-white/[0.04] hover:text-foreground'
                  )}
                  style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontWeight: 400 }}
                >
                  {item.name}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-white/[0.06]">
              <button
                className="w-full btn-pill-outline py-2.5 text-xs font-medium cursor-pointer"
                onClick={() => scrollToSection('#contact')}
                style={{ fontFamily: 'Manrope, system-ui, sans-serif' }}
              >
                Let's Talk ↗
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
