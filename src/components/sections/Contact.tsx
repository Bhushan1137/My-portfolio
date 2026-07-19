import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Linkedin, Github, Twitter, Instagram, Phone, MapPin, Check, Copy, ExternalLink, MessageSquare, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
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
          'EmailJS Notice: The EmailJS Template "To Email" field is not configured in your EmailJS Dashboard. Please set "To Email" to bhushanpmahajan1137@gmail.com in emailjs.com dashboard.'
        );
      } else {
        setErrorMessage(errText || 'Web mail service encountered a connection issue. You can click below to send via your email client directly!');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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
    { icon: Mail, href: `mailto:${primaryEmail}`, label: 'Email' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/bhushan-mahajan-1137-bpm8435', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/Bhushan1137/', label: 'GitHub' },
    { icon: Twitter, href: 'https://x.com/BMAHAJAN1137', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/bhushan.mahajan.1137/', label: 'Instagram' },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-32 bg-muted/20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Let's Build Something <span className="gradient-text">Great</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Whether you have a project idea, job opportunity, or just want to connect, feel free to drop me a message!
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex"
            >
              <Card className="glass-panel w-full border-border/50 shadow-xl">
                <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Send a Message</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-6">
                      Fill out the form below to deliver a message straight to my inbox.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-foreground/80 mb-1">Your Name</label>
                        <Input
                          type="text"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="bg-background/60 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-foreground/80 mb-1">Your Email</label>
                        <Input
                          type="email"
                          name="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="bg-background/60 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-foreground/80 mb-1">Message</label>
                        <Textarea
                          name="message"
                          placeholder="Tell me about your project or opportunity..."
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          required
                          className="bg-background/60 rounded-xl"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full rounded-xl py-6 font-bold text-sm shadow-lg shadow-primary/20"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                            Sending Message...
                          </span>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </div>

                  {/* Submission Status Alerts & Direct Mailto Fallback */}
                  <div className="mt-4">
                    {submitStatus === 'success' && (
                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm font-semibold flex items-center">
                        <Check className="w-4 h-4 mr-2 shrink-0 text-emerald-500" />
                        Thank you! Your message was sent successfully to {primaryEmail}.
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs sm:text-sm space-y-3">
                        <div className="flex items-start">
                          <AlertCircle className="w-4 h-4 mr-2 text-amber-500 shrink-0 mt-0.5" />
                          <span>{errorMessage}</span>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={openMailClient}
                          className="w-full text-xs font-bold rounded-lg border-amber-500/40 hover:bg-amber-500/20 text-foreground"
                        >
                          <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                          Send Directly via Email App (Mailto)
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Direct Contact Cards & Social Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col justify-between space-y-6"
            >
              {/* Quick Contact Info */}
              <Card className="glass-panel border-border/50 shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-foreground">Direct Contact Info</h3>

                  <div className="space-y-4">
                    {/* Email Card */}
                    <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/40 flex items-center justify-between">
                      <div className="flex items-center space-x-3 overflow-hidden">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500 shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="truncate">
                          <span className="text-[11px] font-bold text-muted-foreground block">Email Address</span>
                          <a href={`mailto:${primaryEmail}`} className="text-xs sm:text-sm font-semibold hover:text-primary transition-colors truncate block">
                            {primaryEmail}
                          </a>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 text-xs shrink-0"
                        onClick={() => copyToClipboard(primaryEmail, 'email')}
                      >
                        {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </Button>
                    </div>

                    {/* Phone Card */}
                    <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/40 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500 shrink-0">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-muted-foreground block">Phone Number</span>
                          <a href={`tel:${primaryPhone}`} className="text-xs sm:text-sm font-semibold hover:text-primary transition-colors block">
                            {primaryPhone}
                          </a>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 text-xs shrink-0"
                        onClick={() => copyToClipboard(primaryPhone, 'phone')}
                      >
                        {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </Button>
                    </div>

                    {/* Location Card */}
                    <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/40 flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-pink-500/10 text-pink-500 shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-muted-foreground block">Current Location</span>
                        <span className="text-xs sm:text-sm font-semibold">Indore, Madhya Pradesh, India</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Connect Links */}
              <Card className="glass-panel border-border/50 shadow-xl flex-grow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4 text-foreground">Connect on Networks</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-3 p-3 rounded-xl bg-secondary/40 hover:bg-primary hover:text-primary-foreground transition-all duration-200 border border-border/30 group"
                        >
                          <Icon className="h-4 w-4 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="text-xs font-semibold">{social.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}
