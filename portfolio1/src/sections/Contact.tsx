import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiMessageSquare } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import { portfolioData } from '../config/portfolioData';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const { email, phone, location } = portfolioData.personalInfo;
  
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) tempErrors.name = 'Name is required';
    
    if (!form.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = 'Please provide a valid email';
    }

    if (!form.message.trim()) tempErrors.message = 'Message content cannot be blank';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate API request/EmailJS submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Trigger canvas-confetti fireworks for premium feedback!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#7C3AED', '#06B6D4', '#ffffff']
      });

      // Reset form
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Reset status after a few seconds
      setTimeout(() => setSubmitStatus('idle'), 6000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-100px] w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-secondary mb-2">
            Inquiries
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Contact Channel
          </h3>
          <div className="section-divider w-40" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            
            <h4 className="text-xl font-bold text-white mb-2">Get in Touch</h4>
            <p className="text-sm text-slate-400 font-sans leading-relaxed mb-4">
              Feel free to drop a message regarding freelance contracts, full time positions, or tech collaborations. I'll get back to you inside 24 hours.
            </p>

            {/* Email card */}
            <div className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary-light shrink-0">
                <FiMail size={18} />
              </div>
              <div>
                <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Email Channel</h5>
                <a href={`mailto:${email}`} className="text-sm text-slate-200 font-semibold hover:text-primary-light transition-colors">
                  {email}
                </a>
              </div>
            </div>

            {/* Phone card */}
            <div className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-secondary/30 transition-all">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary-light shrink-0">
                <FiPhone size={18} />
              </div>
              <div>
                <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Direct Mobile</h5>
                <p className="text-sm text-slate-200 font-semibold">{phone}</p>
              </div>
            </div>

            {/* Location card */}
            <div className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-accent/30 transition-all">
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent-light shrink-0">
                <FiMapPin size={18} />
              </div>
              <div>
                <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">HQ Address</h5>
                <p className="text-sm text-slate-200 font-semibold">{location}</p>
              </div>
            </div>

            {/* Micro chat channels */}
            <div className="flex gap-4 mt-4">
              <a 
                href={`tel:${phone}`}
                className="flex-1 py-3 px-2 sm:px-4 rounded-xl border border-green-500/10 hover:border-green-500/30 bg-green-500/5 hover:bg-green-500/10 text-green-400 text-xs font-bold font-mono transition-all flex items-center justify-center gap-2"
              >
                <FiMessageSquare size={14} /> Call Now
              </a>
              <a 
                href={`mailto:${email}`}
                className="flex-1 py-3 px-2 sm:px-4 rounded-xl border border-accent/10 hover:border-accent/30 bg-accent/5 hover:bg-accent/10 text-accent-light text-xs font-bold font-mono transition-all flex items-center justify-center gap-2"
              >
                <FiMail size={14} /> Send Email
              </a>
            </div>

          </div>

          {/* Contact form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/10 text-left bg-slate-950/80">
              
              <h4 className="text-lg font-bold text-white mb-6">Send a Message</h4>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  {/* Name field */}
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-xs font-bold text-slate-400 uppercase mb-2">Your Name *</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      className={`px-4 py-3 bg-black/50 border rounded-xl text-sm font-sans focus:outline-none focus:border-accent focus:shadow-glow-accent text-white ${
                        errors.name ? 'border-red-500' : 'border-white/5'
                      }`}
                      placeholder="e.g. John Doe"
                    />
                    {errors.name && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.name}</span>}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col">
                    <label htmlFor="email" className="text-xs font-bold text-slate-400 uppercase mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      className={`px-4 py-3 bg-black/50 border rounded-xl text-sm font-sans focus:outline-none focus:border-accent focus:shadow-glow-accent text-white ${
                        errors.email ? 'border-red-500' : 'border-white/5'
                      }`}
                      placeholder="e.g. john@example.com"
                    />
                    {errors.email && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.email}</span>}
                  </div>

                </div>

                {/* Phone & Subject Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  {/* Phone field */}
                  <div className="flex flex-col">
                    <label htmlFor="phone" className="text-xs font-bold text-slate-400 uppercase mb-2">Contact Number</label>
                    <input 
                      type="text" 
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-black/50 border border-white/5 rounded-xl text-sm font-sans focus:outline-none focus:border-accent focus:shadow-glow-accent text-white"
                      placeholder="e.g. +91 9999999999"
                    />
                  </div>

                  {/* Subject field */}
                  <div className="flex flex-col">
                    <label htmlFor="subject" className="text-xs font-bold text-slate-400 uppercase mb-2">Subject Matter</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-black/50 border border-white/5 rounded-xl text-sm font-sans focus:outline-none focus:border-accent focus:shadow-glow-accent text-white"
                      placeholder="e.g. Project Consultation"
                    />
                  </div>

                </div>

                {/* Message Box */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-xs font-bold text-slate-400 uppercase mb-2">Your Message *</label>
                  <textarea 
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleInputChange}
                    className={`px-4 py-3 bg-black/50 border rounded-xl text-sm font-sans focus:outline-none focus:border-accent focus:shadow-glow-accent text-white resize-none ${
                      errors.message ? 'border-red-500' : 'border-white/5'
                    }`}
                    placeholder="Write detailed specifications here..."
                  />
                  {errors.message && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.message}</span>}
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white text-sm font-bold shadow-glow-primary hover:scale-[1.01] active:scale-98 disabled:opacity-60 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Dispatching Message...
                    </>
                  ) : (
                    <>
                      <FiSend /> Send Message Channel
                    </>
                  )}
                </button>

                {/* Status messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-xs font-bold font-sans text-center"
                  >
                    Thank you! Message dispatched successfully. Confetti triggers fired!
                  </motion.div>
                )}

              </form>

            </div>
          </div>

        </div>

        {/* Embedded Google Map */}
        <div className="mt-16 rounded-2xl overflow-hidden border border-white/10 h-[300px] shadow-glass relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.712613867623!2d85.12217647614041!3d25.614457714002624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d115162.24716940733!2d85.06064119864273!3d25.60817348981467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            className="absolute inset-0 w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] contrast-[120%]"
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Dipu Kumar Gupta Bihar Location Coordinates"
          />
        </div>

      </div>
    </section>
  );
};
