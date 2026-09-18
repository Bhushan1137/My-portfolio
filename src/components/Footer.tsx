import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

interface FooterSocialLink {
  icon: typeof Github;
  href: string;
  label: string;
}

interface FooterNavLink {
  name: string;
  href: string;
}

const footerSocialLinks: FooterSocialLink[] = [
  { icon: Github, href: 'https://github.com/Bhushan1137/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/bhushan-mahajan-1137-bpm8435', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:bmahajan1802@gmail.com', label: 'Email' },
];

const footerNavLinks: FooterNavLink[] = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollToSection = (href: string) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="relative z-10"
      style={{
        background: '#04050b',
        borderTop: '1px solid rgba(190,202,255,0.1)',
      }}
    >
      <div
        className="w-full"
        style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(122,135,255,0.35), transparent)' }}
      />

      <div
        className="flex flex-col md:flex-row justify-between items-start gap-8 md:items-end"
        style={{ padding: '3rem 6vw' }}
      >
        <div className="flex flex-col gap-2.5">
          <button
            onClick={scrollToTop}
            className="cursor-pointer text-left"
          >
            <span
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: '1.5rem',
                color: '#eef0f8',
                letterSpacing: '-0.06em',
              }}
            >
              BM
            </span>
            <span
              style={{
                fontFamily: 'Manrope, system-ui, sans-serif',
                fontWeight: 600,
                fontSize: '1.5rem',
                color: '#eef0f8',
                letterSpacing: '-0.08em',
                marginLeft: '0.3rem',
              }}
            >
              Bhushan Mahajan
            </span>
          </button>
          <p
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '9px',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#747c99',
            }}
          >
            © {currentYear} — Software Developer & SDE I
          </p>
        </div>

        <div className="flex flex-col gap-4 items-start md:items-end">
          <nav
            className="flex flex-wrap gap-4 md:gap-6"
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {footerNavLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="cursor-pointer transition-colors"
                style={{ color: '#747c99', background: 'none', border: 'none', padding: 0 }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#eef0f8';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#747c99';
                }}
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {footerSocialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center w-8 h-8 rounded-full transition-all"
                  style={{
                    background: 'rgba(190,202,255,0.06)',
                    border: '1px solid rgba(190,202,255,0.12)',
                    color: '#747c99',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#eef0f8';
                    e.currentTarget.style.borderColor = 'rgba(141,182,255,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#747c99';
                    e.currentTarget.style.borderColor = 'rgba(190,202,255,0.12)';
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              );
            })}

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex items-center justify-center w-8 h-8 rounded-full transition-all cursor-pointer"
              style={{
                background: 'rgba(190,202,255,0.06)',
                border: '1px solid rgba(190,202,255,0.12)',
                color: '#747c99',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#eef0f8';
                e.currentTarget.style.borderColor = 'rgba(141,182,255,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#747c99';
                e.currentTarget.style.borderColor = 'rgba(190,202,255,0.12)';
              }}
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
