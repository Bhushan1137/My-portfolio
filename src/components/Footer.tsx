import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Button } from './ui/Button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Bhushan1137/', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/bhushan-mahajan-1137-bpm8435', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:bhushanpmahajan1137@gmail.com', label: 'Email' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border/40 bg-background/80 backdrop-blur-md relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          
          <div>
            <span className="text-lg font-bold text-foreground block mb-1">
              Bhushan<span className="text-primary">.dev</span>
            </span>
            <p className="text-xs text-muted-foreground">
              © {currentYear} Bhushan Mahajan. Software Developer – SDE I. All rights reserved.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-muted-foreground transition-all duration-200"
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
              className="rounded-full w-10 h-10 border-border/60 hover:bg-primary hover:text-primary-foreground shadow-sm"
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
