import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, Calendar, Sparkles, PhoneCall } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    budget: '$5,000 - $10,000'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  React.useEffect(() => {
    const handleBlueprint = () => {
      try {
        const saved = localStorage.getItem('zentrix_agent_blueprint');
        if (saved) {
          const data = JSON.parse(saved);
          setFormData((prev) => ({
            ...prev,
            message: data.message || prev.message,
            budget: data.budget || prev.budget
          }));
        }
      } catch (err) {
        console.error('Error loading AI blueprint:', err);
      }
    };
    
    window.addEventListener('zentrix-blueprint-updated', handleBlueprint);
    // Initial check
    handleBlueprint();
    
    return () => {
      window.removeEventListener('zentrix-blueprint-updated', handleBlueprint);
    };
  }, []);

  const budgetBrackets = [
    '< $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000+'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleBudgetSelect = (bracket: string) => {
    setFormData((prev) => ({ ...prev, budget: bracket }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name.';
    if (!formData.company.trim()) newErrors.company = 'Please provide your company name.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a phone number.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please describe your automation objectives.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate standard server latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background radial overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[10%] left-[5%] w-[450px] h-[450px] rounded-full bg-[#FF4F18]/5 blur-[130px]" />
        <div className="absolute top-[15%] right-[5%] w-[450px] h-[450px] rounded-full bg-[#BEF264]/5 blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left info column */}
          <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start lg:pr-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
              <PhoneCall className="w-3.5 h-3.5 text-[#FF4F18]" />
              <span>Let's Connect</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#140F19] tracking-tight leading-none mb-6 uppercase" id="contact-headline">
              Let's Build Your <br className="hidden lg:inline" />
              AI Workforce
            </h2>

            <p className="text-[#140F19]/60 text-xs uppercase tracking-wider font-bold mb-8 max-w-lg">
              Book your complimentary strategy call. We will examine your manual pipelines, propose a customized automation schema, and outline an exact development timeline.
            </p>

            {/* Quick contact values */}
            <div className="space-y-4 max-w-md w-full">
              {[
                { label: 'Standard Callback', val: 'Under 4 Business Hours' },
                { label: 'Initial Consultation', val: 'Free of Charge (30 Mins)' },
                { label: 'Security Protocols', val: 'Full Confidentiality NDAs Guaranteed' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3.5 rounded-2xl bg-white border border-[#140F19]/10 shadow-[0_4px_20px_rgba(20,15,25,0.02)]">
                  <div className="w-8 h-8 rounded-full bg-[#140F19] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-[#BEF264]" />
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] text-[#140F19]/40 font-mono uppercase tracking-wider block">{item.label}</span>
                    <span className="text-xs font-black text-[#140F19] mt-0.5 block uppercase tracking-tight">{item.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-[#140F19]/10 relative overflow-hidden shadow-[0_15px_45px_rgba(20,15,25,0.03)]">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    noValidate
                    id="zentrix-contact-form"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name field */}
                      <div className="flex flex-col text-left">
                        <label htmlFor="name" className="text-[10px] font-black text-[#140F19]/50 mb-2 uppercase tracking-widest">Your Name</label>
                        <div className="relative">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Sarah Jenkins"
                            className={`w-full px-4 py-3.5 rounded-xl bg-[#FAF9F6] border ${
                              errors.name ? 'border-red-500' : 'border-[#140F19]/15 focus:border-[#FF4F18]'
                            } text-sm text-[#140F19] placeholder-slate-400 focus:outline-none transition-all`}
                          />
                          {errors.name && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                        </div>
                        {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                      </div>

                      {/* Company field */}
                      <div className="flex flex-col text-left">
                        <label htmlFor="company" className="text-[10px] font-black text-[#140F19]/50 mb-2 uppercase tracking-widest">Company</label>
                        <div className="relative">
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="ScribeFlow Inc."
                            className={`w-full px-4 py-3.5 rounded-xl bg-[#FAF9F6] border ${
                              errors.company ? 'border-red-500' : 'border-[#140F19]/15 focus:border-[#FF4F18]'
                            } text-sm text-[#140F19] placeholder-slate-400 focus:outline-none transition-all`}
                          />
                          {errors.company && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                        </div>
                        {errors.company && <p className="text-[10px] text-red-500 mt-1">{errors.company}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Email field */}
                      <div className="flex flex-col text-left">
                        <label htmlFor="email" className="text-[10px] font-black text-[#140F19]/50 mb-2 uppercase tracking-widest">Corporate Email</label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="sarah@scribeflow.com"
                            className={`w-full px-4 py-3.5 rounded-xl bg-[#FAF9F6] border ${
                              errors.email ? 'border-red-500' : 'border-[#140F19]/15 focus:border-[#FF4F18]'
                            } text-sm text-[#140F19] placeholder-slate-400 focus:outline-none transition-all`}
                          />
                          {errors.email && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                        </div>
                        {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                      </div>

                      {/* Phone field */}
                      <div className="flex flex-col text-left">
                        <label htmlFor="phone" className="text-[10px] font-black text-[#140F19]/50 mb-2 uppercase tracking-widest">Phone Number</label>
                        <div className="relative">
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+1 (555) 019-2834"
                            className={`w-full px-4 py-3.5 rounded-xl bg-[#FAF9F6] border ${
                              errors.phone ? 'border-red-500' : 'border-[#140F19]/15 focus:border-[#FF4F18]'
                            } text-sm text-[#140F19] placeholder-slate-400 focus:outline-none transition-all`}
                          />
                          {errors.phone && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                        </div>
                        {errors.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Target Budget select */}
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] font-black text-[#140F19]/50 mb-2 uppercase tracking-widest">Target Budget Range</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {budgetBrackets.map((bracket) => (
                          <button
                            key={bracket}
                            type="button"
                            onClick={() => handleBudgetSelect(bracket)}
                            className={`px-3 py-3 rounded-full text-xs font-black border transition-all focus:outline-none cursor-pointer uppercase tracking-wider ${
                              formData.budget === bracket
                                ? 'bg-[#140F19] border-[#140F19] text-white'
                                : 'bg-white border-[#140F19]/10 text-[#140F19]/60 hover:text-[#140F19] hover:bg-[#FAF9F6]'
                            }`}
                          >
                            {bracket}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message field */}
                    <div className="flex flex-col text-left">
                      <label htmlFor="message" className="text-[10px] font-black text-[#140F19]/50 mb-2 uppercase tracking-widest">Automation Goals / Message</label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us what workflows you want automated..."
                          className={`w-full px-4 py-3.5 rounded-xl bg-[#FAF9F6] border ${
                            errors.message ? 'border-red-500' : 'border-[#140F19]/15 focus:border-[#FF4F18]'
                          } text-sm text-[#140F19] placeholder-slate-400 focus:outline-none transition-all resize-none`}
                        />
                        {errors.message && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-4" />}
                      </div>
                      {errors.message && <p className="text-[10px] text-red-500 mt-1">{errors.message}</p>}
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative inline-flex items-center justify-center px-6 py-4 rounded-full text-xs font-black uppercase tracking-wider text-white transition-all bg-[#140F19] hover:bg-[#FF4F18] shadow-md disabled:opacity-50 disabled:pointer-events-none focus:outline-none cursor-pointer group"
                      id="form-submit-btn"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Syncing with Zentrix AI Engine...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          <span>Book Free Strategy Call</span>
                        </div>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="text-center py-10 flex flex-col items-center"
                    id="form-success-recap"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#BEF264] flex items-center justify-center border border-black/5 mb-6">
                      <CheckCircle2 className="w-8 h-8 text-[#140F19]" />
                    </div>

                    <h3 className="text-2xl font-black text-[#140F19] tracking-tight uppercase mb-3">
                      Strategy Session Requested!
                    </h3>

                    <p className="text-[#140F19]/60 text-xs uppercase font-bold tracking-wider max-w-md mx-auto mb-8 leading-relaxed">
                      Thanks, <span className="text-[#FF4F18] font-bold">{formData.name}</span>. We've captured your project blueprint for <span className="text-[#FF4F18] font-bold">{formData.company}</span>.
                    </p>

                    {/* Interactive recap box */}
                    <div className="w-full max-w-md bg-[#FAF9F6] border border-[#140F19]/10 rounded-2xl p-5 text-left space-y-3.5 mb-8">
                      <div className="inline-flex items-center space-x-2 text-[10px] font-black uppercase text-[#FF4F18]">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        <span>Submission Ticket Details</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 border-t border-[#140F19]/10 pt-3 text-[11px] sm:text-xs text-[#140F19]">
                        <div>
                          <span className="text-[#140F19]/40 uppercase font-black tracking-widest text-[9px]">Contact Phone</span>
                          <p className="text-[#140F19]/80 mt-0.5 font-mono font-bold">{formData.phone}</p>
                        </div>
                        <div>
                          <span className="text-[#140F19]/40 uppercase font-black tracking-widest text-[9px]">Target Budget</span>
                          <p className="text-[#140F19]/80 mt-0.5 font-mono font-bold">{formData.budget}</p>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[#140F19]/40 uppercase font-black tracking-widest text-[9px]">Callback Target</span>
                          <p className="text-[#140F19]/70 mt-0.5 leading-normal">We will call or email you at <strong className="text-[#FF4F18] font-mono font-bold">{formData.email}</strong> within 4 business hours.</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setFormData({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          message: '',
                          budget: '$5,000 - $10,000'
                        });
                      }}
                      className="px-6 py-2.5 rounded-full border border-[#140F19]/10 bg-white hover:bg-[#FAF9F6] text-xs font-black uppercase tracking-wider text-[#140F19] transition-all"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
