import { useState } from 'react';
import type { FormEvent } from 'react';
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
  Radio,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import emailjs from '@emailjs/browser';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const primaryEmail = 'bmahajan1802@gmail.com';
  const primaryPhone = '+91 8435262494';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
          to_email: primaryEmail,
          to_name: 'Bhushan Mahajan',
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          message: formData.message,
          user_name: formData.name,
          user_email: formData.email,
          name: formData.name,
          email: formData.email,
          recipient_email: primaryEmail,
        },
        publicKey
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error: any) {
      console.error('EmailJS submit error:', error);
      setSubmitStatus('error');
      const errText = error?.text || error?.message || (typeof error === 'string' ? error : '');

      if (errText.includes('recipients address is empty') || errText.includes('422')) {
        setErrorMessage(
          'EmailJS Notice: The EmailJS Template "To Email" field is not configured in your EmailJS Dashboard. Please set "To Email" to bmahajan1802@gmail.com in emailjs.com dashboard.'
        );
      } else {
        setErrorMessage(
          errText || 'Web mail service encountered a connection issue. You can click below to send via your email client directly!'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
    window.open(`mailto:${primaryEmail}?subject=${subject}&body=${body}`, '_blank');
  };

  const socialLinks = [
    { icon: Mail, href: `mailto:${primaryEmail}`, label: 'Email', handle: 'bmahajan1802@gmail.com' },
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

  return (
    <section id="contact" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge mx-auto mb-4">
            <Radio className="w-3.5 h-3.5 animate-pulse text-indigo-600 dark:text-electric-cyan" />
            <span>Signal Transmission</span>
          </div>
          <h2 className="section-title mb-4">
            Let's Build Something <span className="gradient-text">Extraordinary</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
          <p className="section-description">
            Available for software engineering roles, high-impact web development projects, and technical collaborations.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex"
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8 w-full glow-card border-slate-200 dark:border-border/40 flex flex-col justify-between relative overflow-hidden">
                {/* Gradient top highlight */}
                <div className="h-1.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-electric-indigo dark:via-electric-violet dark:to-electric-pink absolute top-0 left-0 right-0" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-foreground">Send a Message</h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-muted-foreground mt-1">
                        Direct transmission to inbox with rapid turnaround.
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-primary/10 dark:text-primary">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-800 dark:text-foreground/80 mb-1.5 uppercase">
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

                    <Button
                      type="submit"
                      className="w-full rounded-2xl py-6 font-bold text-sm btn-gradient cursor-pointer"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Transmitting Transmission...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center">
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                          <Sparkles className="ml-2 h-3.5 w-3.5" />
                        </span>
                      )}
                    </Button>
                  </form>
                </div>

                {/* Status notifications */}
                <div className="mt-4">
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-semibold flex items-center"
                    >
                      <Check className="w-4 h-4 mr-2 shrink-0 text-emerald-500" />
                      Transmission successful! Message dispatched to {primaryEmail}.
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

            {/* Direct Contact Cards & Social Channels */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col justify-between space-y-6"
            >
              {/* Direct Info */}
              <div className="glass-panel rounded-2xl p-6 glow-card border-slate-200 dark:border-border/40">
                <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-foreground flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-indigo-600 dark:text-electric-cyan" />
                  Direct Channels
                </h3>

                <div className="space-y-3.5">
                  {/* Email */}
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-secondary/30 border border-slate-200 dark:border-border/30 flex items-center justify-between group hover:border-indigo-400 dark:hover:border-primary/30 transition-colors">
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 shadow-xs">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-muted-foreground block uppercase">
                          Email Address
                        </span>
                        <a
                          href={`mailto:${primaryEmail}`}
                          className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground hover:text-indigo-600 dark:hover:text-primary transition-colors truncate block"
                        >
                          {primaryEmail}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-2 text-xs shrink-0 text-slate-600 hover:text-indigo-600 dark:text-muted-foreground cursor-pointer"
                      onClick={() => copyToClipboard(primaryEmail, 'email')}
                      aria-label="Copy email"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </Button>
                  </div>

                  {/* Phone */}
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-secondary/30 border border-slate-200 dark:border-border/30 flex items-center justify-between group hover:border-purple-400 dark:hover:border-primary/30 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0 shadow-xs">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-muted-foreground block uppercase">
                          Telephone
                        </span>
                        <a
                          href={`tel:${primaryPhone}`}
                          className="text-xs sm:text-sm font-bold text-slate-900 dark:text-foreground hover:text-indigo-600 dark:hover:text-primary transition-colors block"
                        >
                          {primaryPhone}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-2 text-xs shrink-0 text-slate-600 hover:text-indigo-600 dark:text-muted-foreground cursor-pointer"
                      onClick={() => copyToClipboard(primaryPhone, 'phone')}
                      aria-label="Copy phone"
                    >
                      {copiedPhone ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </Button>
                  </div>

                  {/* Location */}
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-secondary/30 border border-slate-200 dark:border-border/30 flex items-center space-x-3">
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

              {/* Social Network Hub */}
              <div className="glass-panel rounded-2xl p-6 glow-card border-slate-200 dark:border-border/40 flex-grow">
                <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-foreground">Connect Across Networks</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-secondary/30 hover:bg-indigo-600 hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-200 border border-slate-200 dark:border-border/20 text-slate-800 dark:text-foreground group shadow-xs"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors" />
                        <div className="truncate">
                          <span className="text-xs font-bold block">{social.label}</span>
                          <span className="text-[10px] opacity-70 block truncate font-mono">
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
