import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Code2, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from './ui/Button';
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

      // Scroll spy for active section highlight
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
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'py-2.5 backdrop-blur-xl bg-white/80 dark:bg-background/80 border-b border-slate-200/80 dark:border-border/40 shadow-sm dark:shadow-lg dark:shadow-black/20'
          : 'bg-transparent py-4'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 sm:h-14">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('#home')}
              className="flex items-center space-x-2.5 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-primary/10 flex items-center justify-center border border-indigo-500/20 dark:border-primary/20 group-hover:scale-105 transition-transform overflow-hidden relative shadow-sm">
                {theme !== 'dark' ? (
                  <img
                    src="/bhushan_dark.png"
                    alt="BM Logo"
                    className="h-7 w-7 object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <img
                    src="/bhushan.png"
                    alt="BM Logo"
                    className="h-7 w-7 object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                )}
                <Code2 className="h-5 w-5 text-indigo-600 dark:text-primary hidden group-hover:block" />
              </div>
              <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-foreground">
                Bhushan<span className="gradient-text">.dev</span>
              </span>
            </button>
          </div>

          {/* Desktop Navigation Pill */}
          <div className="hidden lg:flex items-center space-x-1 bg-slate-100/90 dark:bg-secondary/40 backdrop-blur-xl px-3 py-1.5 rounded-full border border-slate-200 dark:border-border/40 shadow-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={cn(
                    'px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer',
                    isActive
                      ? 'btn-gradient font-bold shadow-md shadow-indigo-500/30'
                      : 'text-slate-600 dark:text-muted-foreground hover:text-slate-900 dark:hover:text-foreground hover:bg-white/80 dark:hover:bg-background/60'
                  )}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full w-9 h-9 border-slate-300 dark:border-border/50 bg-white/80 dark:bg-transparent hover:bg-slate-100 dark:hover:bg-accent cursor-pointer shadow-sm"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-800" />
              )}
            </Button>
            <Button
              size="sm"
              className="rounded-full text-xs font-bold px-5 py-2 btn-gradient cursor-pointer"
              onClick={() => scrollToSection('#contact')}
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Hire Me
            </Button>
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="flex lg:hidden items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full w-9 h-9 cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-800" />
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-xl w-9 h-9 border-slate-300 dark:border-border/60 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 glass-panel rounded-2xl border border-slate-200 dark:border-border/60 shadow-2xl space-y-1 animate-in fade-in slide-in-from-top-4 duration-200">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={cn(
                    'block w-full text-left px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer',
                    isActive
                      ? 'btn-gradient font-bold'
                      : 'text-slate-600 dark:text-muted-foreground hover:bg-slate-100 dark:hover:bg-accent hover:text-slate-900 dark:hover:text-foreground'
                  )}
                >
                  {item.name}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-slate-200 dark:border-border/40">
              <Button
                className="w-full text-xs font-bold rounded-xl py-2.5 btn-gradient cursor-pointer"
                onClick={() => scrollToSection('#contact')}
              >
                Get In Touch
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
