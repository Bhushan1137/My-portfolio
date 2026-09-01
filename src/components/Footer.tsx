import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';
import { Button } from './ui/Button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Bhushan1137/', label: 'GitHub' },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/bhushan-mahajan-1137-bpm8435',
      label: 'LinkedIn',
    },
    { icon: Mail, href: 'mailto:bmahajan1802@gmail.com', label: 'Email' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-border/40 bg-white/80 dark:bg-background/80 backdrop-blur-xl relative z-10">
      {/* Ambient gradient top accent */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-indigo-500/40 dark:via-electric-indigo/40 to-transparent w-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-1.5">
              <div className="w-6 h-6 rounded-lg bg-indigo-500/10 dark:bg-primary/10 flex items-center justify-center text-indigo-600 dark:text-primary">
                <Code2 className="w-3.5 h-3.5" />
              </div>
              <span className="text-base font-bold text-slate-900 dark:text-foreground">
                Bhushan<span className="gradient-text">.dev</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-muted-foreground max-w-sm">
              © {currentYear} Bhushan Mahajan. Software Developer – SDE I. Crafted with React, Three.js & Tailwind CSS.
            </p>
          </div>

          <div className="flex items-center space-x-5">
            <div className="flex space-x-2.5">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-slate-100 dark:bg-secondary/40 hover:bg-indigo-600 hover:text-white dark:hover:bg-primary dark:hover:text-white text-slate-700 dark:text-muted-foreground transition-all duration-200 border border-slate-200 dark:border-border/30 shadow-xs"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="rounded-full w-9 h-9 border-slate-300 dark:border-border/60 hover:bg-indigo-600 hover:text-white dark:hover:bg-primary dark:hover:text-white text-slate-700 dark:text-muted-foreground bg-white dark:bg-transparent shadow-xs cursor-pointer transition-all"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
