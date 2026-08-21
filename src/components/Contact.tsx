import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  MessageSquare,
  Sparkles,
  MapPin,
  Clock,
  ExternalLink,
  User,
  Briefcase,
} from 'lucide-react';
import { profileLinks } from '../data/portfolioData';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
};

const buttonVariants = {
  idle: { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95, transition: { duration: 0.1 } },
};

const floatVariants = {
  initial: { y: 0 },
  animate: {
    y: [-3, 3, -3],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(formData);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Updated links
  const githubUrl = 'https://github.com/reddy2045?tab=repositories';
  const linkedinUrl = 'https://www.linkedin.com/in/gundluru-reddy-ganesh-437b59309/';

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      errs.name = 'Please provide your name';
    }

    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Please provide a subject';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please enter your message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message should be at least 10 characters';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      if (!formRef.current) {
        throw new Error('Contact form is unavailable');
      }

      const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;
      if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
        throw new Error('EmailJS is not configured');
      }

      await emailjs.sendForm(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmittedData(formData);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setIsSubmitted(true);
    } catch {
      setSubmitError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitted(false);
    setErrors({});
    setSubmitError('');
  };

  return (
    <motion.section
      id="contact"
      className="relative py-16 md:py-24 bg-gradient-to-b from-white to-slate-50/50 border-b border-slate-200 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 45, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/3 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div className="flex flex-col items-start mb-12" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 text-emerald-800 text-[11px] font-mono font-semibold uppercase tracking-wider"
            whileHover={{ scale: 1.03 }}
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Mail className="w-4 h-4 text-emerald-600" />
            </motion.span>
            <span>Direct Outreach</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-4">
            Let's <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Interested in discussing an internship, junior data analyst opening, or analytics engineering project? Drop a line below or reach out directly.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mt-5" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Details & Links */}
          <motion.div className="lg:col-span-5 space-y-4" variants={itemVariants}>
            {/* Email Card */}
            <motion.div
              className="p-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 hover:border-emerald-300/80 shadow-sm hover:shadow-md transition-all duration-300"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-500 flex items-center gap-1.5 font-semibold">
                  <Mail className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Email Address</span>
                </span>
                <motion.button
                  onClick={() => handleCopy(profileLinks.email, 'email')}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 hover:text-emerald-800 font-semibold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-700" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>
              </div>
              <a
                href={`mailto:${profileLinks.email}`}
                className="text-sm sm:text-base font-semibold text-slate-900 hover:text-emerald-700 transition-colors font-mono break-all"
              >
                {profileLinks.email}
              </a>
            </motion.div>

            {/* LinkedIn Card */}
            <motion.div
              className="p-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 hover:border-cyan-300/80 shadow-sm hover:shadow-md transition-all duration-300"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-500 flex items-center gap-1.5 font-semibold">
                  <Linkedin className="w-3.5 h-3.5 text-cyan-600" />
                  <span>LinkedIn Profile</span>
                </span>
                <motion.button
                  onClick={() => handleCopy(linkedinUrl, 'linkedin')}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-700 hover:text-cyan-800 font-semibold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {copiedField === 'linkedin' ? (
                    <>
                      <Check className="w-3 h-3 text-cyan-700" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>
              </div>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-semibold text-slate-900 hover:text-cyan-700 transition-colors font-mono break-all flex items-center gap-1.5"
              >
                linkedin.com/in/gundluru-reddy-ganesh
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </motion.div>

            {/* GitHub Card */}
            <motion.div
              className="p-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 hover:border-purple-300/80 shadow-sm hover:shadow-md transition-all duration-300"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-500 flex items-center gap-1.5 font-semibold">
                  <Github className="w-3.5 h-3.5 text-purple-600" />
                  <span>GitHub Repositories</span>
                </span>
                <motion.button
                  onClick={() => handleCopy(githubUrl, 'github')}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-700 hover:text-purple-800 font-semibold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {copiedField === 'github' ? (
                    <>
                      <Check className="w-3 h-3 text-purple-700" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>
              </div>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-semibold text-slate-900 hover:text-purple-700 transition-colors font-mono break-all flex items-center gap-1.5"
              >
                github.com/reddy2045
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </motion.div>

            {/* Quick Status Box */}
            <motion.div
              className="p-5 rounded-2xl bg-gradient-to-r from-slate-50/80 to-white border border-slate-200/80 text-xs text-slate-600 space-y-2.5"
              variants={cardVariants}
            >
              <div className="flex items-center gap-2.5 text-slate-700">
                <motion.div
                  animate={floatVariants.animate}
                  variants={floatVariants}
                >
                  <MapPin className="w-4 h-4 text-emerald-600" />
                </motion.div>
                <span>Location: {profileLinks.location} (Open to On-site / Hybrid / Remote)</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>Response Time: Typically within 24 hours</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 pt-1.5 border-t border-slate-200/50">
                <Briefcase className="w-4 h-4 text-amber-600" />
                <span>Open to: Data Analyst • Analytics Engineer • Internship</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div className="lg:col-span-7" variants={itemVariants}>
            <motion.div
              className="p-6 sm:p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* Decorative gradient line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />

              {isSubmitted ? (
                <motion.div
                  className="py-10 text-center space-y-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Thank You for Reaching Out!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    <span className="text-emerald-700 font-semibold">✓ Message sent successfully! I'll get back to you within 24 hours.</span>
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${profileLinks.email}?subject=${encodeURIComponent(
                        submittedData.subject || 'Data Analyst Inquiry'
                      )}&body=${encodeURIComponent(
                        `Hi Reddy Ganesh,\n\n${submittedData.message}\n\nFrom: ${submittedData.name} (${submittedData.email})`
                      )}`}
                      className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 inline-flex items-center gap-2 shadow-md hover:shadow-lg"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Mail App</span>
                    </a>
                    <motion.button
                      onClick={resetForm}
                      className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Send Another Message
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">
                        Your Name <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Sharma"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border ${
                          errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-emerald-600'
                        } text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all duration-200`}
                      />
                      {errors.name && (
                        <motion.span
                          className="text-[11px] text-red-600 font-mono mt-1 block"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {errors.name}
                        </motion.span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">
                        Your Email <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border ${
                          errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-emerald-600'
                        } text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all duration-200`}
                      />
                      {errors.email && (
                        <motion.span
                          className="text-[11px] text-red-600 font-mono mt-1 block"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {errors.email}
                        </motion.span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">
                      Subject <span className="text-emerald-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      required
                      aria-invalid={Boolean(errors.subject)}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Data Analyst Opportunity / Interview Request"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border ${
                        errors.subject ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-emerald-600'
                      } text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all duration-200`}
                    />
                    {errors.subject && (
                      <motion.span
                        className="text-[11px] text-red-600 font-mono mt-1 block"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.subject}
                      </motion.span>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">
                      Message <span className="text-emerald-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      aria-invalid={Boolean(errors.message)}
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your note or opportunity details here..."
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border ${
                        errors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-emerald-600'
                      } text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all duration-200 resize-none`}
                    />
                    {errors.message && (
                      <motion.span
                        className="text-[11px] text-red-600 font-mono mt-1 block"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.message}
                      </motion.span>
                    )}
                  </div>

                  {submitError && (
                    <motion.p
                      role="alert"
                      className="text-sm text-red-600 font-mono flex items-center gap-1.5"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <AlertCircle className="w-4 h-4" />
                      {submitError}
                    </motion.p>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                    variants={buttonVariants}
                    initial="idle"
                    whileHover="hover"
                    whileTap="tap"
                  >
                    {/* Shine effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    {isSubmitting ? (
                      <>
                        <span className="animate-pulse">Sending...</span>
                        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <Send className="w-4 h-4" />
                        </motion.span>
                      </>
                    )}
                  </motion.button>

                  {/* Trust badge */}
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono pt-2">
                    <Sparkles className="w-3 h-3 text-emerald-500" />
                    <span>Your message is encrypted and sent securely via EmailJS</span>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};