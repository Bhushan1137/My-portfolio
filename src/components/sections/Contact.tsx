import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Phone,
  MapPin,
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { SectionHeader } from '../ui/SectionHeader';
import { SPRING_EASING } from '../../lib/animations';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface SocialLinkItem {
  icon: typeof Mail;
  href: string;
  label: string;
  handle: string;
}

const PRIMARY_EMAIL = 'bmahajan1802@gmail.com';
const PRIMARY_PHONE = '+91 8435262494';

const socialLinks: SocialLinkItem[] = [
  { icon: Mail, href: `mailto:${PRIMARY_EMAIL}`, label: 'Email', handle: 'bmahajan1802@gmail.com' },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/bhushan-mahajan-1137-bpm8435',
    label: 'LinkedIn',
    handle: 'bhushan-mahajan',
  },
  { icon: Github, href: 'https://github.com/Bhushan1137/', label: 'GitHub', handle: 'Bhushan1137' },
  { icon: Twitter, href: 'https://x.com/BMAHAJAN1137', label: 'Twitter (X)', handle: '@BMAHAJAN1137' },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/bhushan.mahajan.1137/',
    label: 'Instagram',
    handle: '@bhushan.mahajan.1137',
  },
];

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const serviceId = 'service_7tcjbeh';
      const templateId = 'template_4afc6kt';
      const publicKey = '7OmCKsEjJB7XIofC6';

      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: PRIMARY_EMAIL,
          to_name: 'Bhushan Mahajan',
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          message: formData.message,
          user_name: formData.name,
          user_email: formData.email,
          name: formData.name,
          email: formData.email,
          recipient_email: PRIMARY_EMAIL,
        },
        publicKey
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error: unknown) {
      setSubmitStatus('error');
      const errorRecord = error as { text?: string; message?: string } | undefined;
      const errorDetail = errorRecord?.text || errorRecord?.message || (typeof error === 'string' ? error : '');

      if (errorDetail.includes('recipients address is empty') || errorDetail.includes('422')) {
        setErrorMessage(
          'EmailJS Notice: The EmailJS Template "To Email" field is not configured in your EmailJS Dashboard. Please set "To Email" to bmahajan1802@gmail.com in emailjs.com dashboard.'
        );
      } else {
        setErrorMessage(
          errorDetail || 'Web mail service encountered a connection issue. You can click below to send via your email client directly!'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const openMailClient = () => {
    const subject = encodeURIComponent(`Inquiry from Portfolio - ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:${PRIMARY_EMAIL}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Signal Transmission"
          title="Let's Build Something"
          highlight="Extraordinary"
          description="Available for software engineering roles, high-impact web development projects, and technical collaborations."
        />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: SPRING_EASING, delay: 0.08 }}
              className="lg:col-span-7 flex"
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8 w-full glow-card flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 right-0"
                  style={{ height: '2px', background: 'linear-gradient(90deg, #4f5fff, #7a87ff, #8db6ff)' }}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3
                        style={{
                          fontFamily: 'Manrope, system-ui, sans-serif',
                          fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                          fontWeight: 600,
                          color: '#eef0f8',
                          margin: 0,
                          letterSpacing: '-0.04em',
                        }}
                      >
                        Send a Message
                      </h3>
                      <p
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '10px',
                          fontWeight: 500,
                          color: '#737da9',
                          letterSpacing: '0.1em',
                          marginTop: '4px',
                        }}
                      >
                        Direct transmission to inbox with rapid turnaround.
                      </p>
                    </div>
                    <div
                      className="p-2.5 rounded-xl"
                      style={{ background: 'rgba(122,135,255,0.1)', border: '1px solid rgba(190,202,255,0.18)' }}
                    >
                      <MessageSquare className="w-5 h-5" style={{ color: '#9faeff' }} />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '9px',
                          fontWeight: 500,
                          letterSpacing: '0.18em',
                          textTransform: 'uppercase',
                          color: '#8790b4',
                          display: 'block',
                          marginBottom: '6px',
                        }}
                      >
                        Your Name
                      </label>
                      <Input
                        type="text"
                        name="name"
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-white dark:bg-background/40 border-slate-300 dark:border-border/40 focus:border-indigo-500 dark:focus:border-primary/60 rounded-xl font-sans text-slate-900 dark:text-foreground shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-800 dark:text-foreground/80 mb-1.5 uppercase">
                        Your Email
                      </label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="e.g. john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-white dark:bg-background/40 border-slate-300 dark:border-border/40 focus:border-indigo-500 dark:focus:border-primary/60 rounded-xl font-sans text-slate-900 dark:text-foreground shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-800 dark:text-foreground/80 mb-1.5 uppercase">
                        Message & Project Details
                      </label>
                      <Textarea
                        name="message"
                        placeholder="Tell me about your opportunity, project specifications, or timeline..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        required
                        className="bg-white dark:bg-background/40 border-slate-300 dark:border-border/40 focus:border-indigo-500 dark:focus:border-primary/60 rounded-xl font-sans text-slate-900 dark:text-foreground shadow-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-gradient cursor-pointer flex items-center justify-center gap-2"
                      style={{
                        fontFamily: 'Manrope, system-ui, sans-serif',
                        fontSize: '0.88rem',
                        fontWeight: 500,
                        padding: '0.9rem',
                      }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Transmitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>

                <div className="mt-4">
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-semibold flex items-center"
                    >
                      <Check className="w-4 h-4 mr-2 shrink-0 text-emerald-500" />
                      Transmission successful! Message dispatched to {PRIMARY_EMAIL}.
                    </motion.div>
                  )}

                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs sm:text-sm space-y-3"
                    >
                      <div className="flex items-start">
                        <AlertCircle className="w-4 h-4 mr-2 text-amber-500 shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={openMailClient}
                        className="w-full text-xs font-bold rounded-lg border-amber-500/40 hover:bg-amber-500/20 text-slate-900 dark:text-foreground"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Dispatch Directly via Default Mail Client (Mailto)
                      </Button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: SPRING_EASING, delay: 0.16 }}
              className="lg:col-span-5 flex flex-col justify-between space-y-6"
            >
              <div className="glass-panel rounded-2xl p-6 glow-card">
                <h3
                  style={{
                    fontFamily: 'Manrope, system-ui, sans-serif',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: '#eef0f8',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <Sparkles className="w-4 h-4" style={{ color: '#9faeff' }} />
                  Direct Channels
                </h3>

                <div className="space-y-3.5">
                  <div
                    className="p-3.5 rounded-xl flex items-center justify-between group transition-colors"
                    style={{ background: 'rgba(122,135,255,0.05)', border: '1px solid rgba(190,202,255,0.12)' }}
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 shadow-xs">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-muted-foreground block uppercase">
                          Email Address
                        </span>
                        <a
                          href={`mailto:${PRIMARY_EMAIL}`}
                          className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground hover:text-indigo-600 dark:hover:text-primary transition-colors truncate block"
                        >
                          {PRIMARY_EMAIL}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-2 text-xs shrink-0 text-slate-600 hover:text-indigo-600 dark:text-muted-foreground cursor-pointer"
                      onClick={() => copyToClipboard(PRIMARY_EMAIL, 'email')}
                      aria-label="Copy email"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </Button>
                  </div>

                  <div
                    className="p-3.5 rounded-xl flex items-center justify-between group transition-colors"
                    style={{ background: 'rgba(122,135,255,0.05)', border: '1px solid rgba(190,202,255,0.12)' }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0 shadow-xs">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-muted-foreground block uppercase">
                          Telephone
                        </span>
                        <a
                          href={`tel:${PRIMARY_PHONE}`}
                          className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground hover:text-indigo-600 dark:hover:text-primary transition-colors block"
                        >
                          {PRIMARY_PHONE}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-2 text-xs shrink-0 text-slate-600 hover:text-indigo-600 dark:text-muted-foreground cursor-pointer"
                      onClick={() => copyToClipboard(PRIMARY_PHONE, 'phone')}
                      aria-label="Copy phone"
                    >
                      {copiedPhone ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </Button>
                  </div>

                  <div
                    className="p-3.5 rounded-xl flex items-center gap-3"
                    style={{ background: 'rgba(122,135,255,0.05)', border: '1px solid rgba(190,202,255,0.12)' }}
                  >
                    <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 shrink-0 shadow-xs">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-muted-foreground block uppercase">
                        Current Base
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground">
                        Indore, Madhya Pradesh, India
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-6 glow-card flex-grow">
                <h3
                  style={{
                    fontFamily: 'Manrope, system-ui, sans-serif',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: '#eef0f8',
                    marginBottom: '1rem',
                  }}
                >
                  Connect Across Networks
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group"
                        style={{
                          background: 'rgba(122,135,255,0.05)',
                          border: '1px solid rgba(190,202,255,0.12)',
                          textDecoration: 'none',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(122,135,255,0.15)';
                          e.currentTarget.style.borderColor = 'rgba(141,182,255,0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(122,135,255,0.05)';
                          e.currentTarget.style.borderColor = 'rgba(190,202,255,0.12)';
                        }}
                      >
                        <Icon className="h-4 w-4 shrink-0" style={{ color: '#9faeff' }} />
                        <div className="truncate">
                          <span
                            style={{
                              fontFamily: 'Manrope, system-ui, sans-serif',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              color: '#eef0f8',
                              display: 'block',
                            }}
                          >
                            {social.label}
                          </span>
                          <span
                            style={{
                              fontFamily: 'DM Mono, monospace',
                              fontSize: '10px',
                              color: '#737da9',
                              letterSpacing: '0.06em',
                              display: 'block',
                            }}
                          >
                            {social.handle}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
