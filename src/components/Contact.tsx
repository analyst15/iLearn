import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'ielts',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: "contact",
          data: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone || 'Not Provided',
            program: programsList.find(p => p.value === formData.program)?.label || formData.program,
            message: formData.message
          }
        })
      });

      const resData = await response.json();
      if (response.ok && resData.success) {
        setSubmitted(true);
      } else {
        setSubmitError(resData.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setSubmitError('An error occurred. Please check your internet connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      program: 'ielts',
      message: ''
    });
    setSubmitted(false);
    setSubmitError('');
  };

  const programsList = [
    { value: 'ielts', label: 'IELTS Training' },
    { value: 'toefl', label: 'TOEFL Training' },
    { value: 'pte', label: 'PTE Training' },
    { value: 'gmat', label: 'GMAT Training' },
    { value: 'sat', label: 'SAT Training' },
    { value: 'duolingo', label: 'Duolingo Training' },
    { value: 'gre', label: 'GRE Training' },
    { value: 'general', label: 'General Inquiry / Other' }
  ];

  const officesList = [
    {
      id: 'head-office',
      title: 'Head Office',
      badge: 'Nairobi (Westlands)',
      isHeadquarters: true,
      address: 'Ground Floor, Sound Plaza, Woodvale Grove Road, Westlands, Nairobi.',
      phone: '(+254) 113 876749',
      phoneRaw: '+254113876749',
      email: 'info@ilearn-global.com',
      hoursWeekdays: 'Mon - Fri: 8:30 AM - 5:00 PM',
      hoursSaturday: 'Sat: 8:30 AM - 3:00 PM',
      hoursClosed: 'Sundays & Public Holidays: Closed'
    },
    {
      id: 'eastleigh-office',
      title: 'Eastleigh Office',
      badge: 'Nairobi (Eastleigh)',
      isHeadquarters: false,
      address: 'BBS Mall, 1st Floor, Opposite Taaj Money Transfer, Eastleigh, Nairobi.',
      phone: '(+254) 101 353731',
      phoneRaw: '+254101353731',
      email: 'eastleigh@ilearn-global.com',
      hoursWeekdays: 'Mon - Fri: 8:30 AM - 5:00 PM',
      hoursSaturday: 'Sat: 8:30 AM - 3:00 PM',
      hoursClosed: 'Sundays & Public Holidays: Closed'
    },
    {
      id: 'eldoret-office',
      title: 'Eldoret Office',
      badge: 'Eldoret Town',
      isHeadquarters: false,
      address: 'Ground Floor, Metro Plaza, Oloo Street, Eldoret Town.',
      phone: '(+254) 752 503636',
      phoneRaw: '+254752503636',
      email: 'eldoret@ilearn-global.com',
      hoursWeekdays: 'Mon - Fri: 8:30 AM - 5:00 PM',
      hoursSaturday: 'Sat: 8:30 AM - 3:00 PM',
      hoursClosed: 'Sundays & Public Holidays: Closed'
    },
    {
      id: 'kapsabet-office',
      title: 'Kapsabet Office',
      badge: 'Kapsabet Town',
      isHeadquarters: false,
      address: '1st Floor, Raiya Plaza, Opposite Kapsabet Bus Stage, Kapsabet Town.',
      phone: '(+254) 756 696250',
      phoneRaw: '+254756696250',
      email: 'kapsabet@ilearn-global.com',
      hoursWeekdays: 'Mon - Fri: 8:30 AM - 5:00 PM',
      hoursSaturday: 'Sat: 8:30 AM - 3:00 PM',
      hoursClosed: 'Sundays & Public Holidays: Closed'
    }
  ];

  return (
    <section id="contact-section-container" className="py-20 sm:py-24 bg-slate-50 text-slate-900 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Form Container (Centered Max Width 3xl) */}
        <div className="max-w-3xl mx-auto mb-20 sm:mb-24">
          
          {/* Header Block */}
          <div id="contact-header" className="text-center mb-10 space-y-3">
            <span className="text-indigo-600 text-xs sm:text-sm font-bold font-mono tracking-widest uppercase bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100/60">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900">
              Contact Us Today
            </h2>
            <p className="text-slate-500 text-xs sm:text-base leading-relaxed max-w-lg mx-auto">
              Have questions about our training tracks or enrollment schedules? Send us a message, and an academic coordinator will reach out shortly.
            </p>
          </div>

          {/* Contact Form Container Card */}
          <div id="contact-card" className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-100 relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  
                  {/* Two Column Layout for Basic Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={submitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="E.g. Dr. Lynn Abungu"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all disabled:opacity-60"
                      />
                    </div>

                    {/* Email Address */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        disabled={submitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="E.g. lynn@example.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all disabled:opacity-60"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Phone Number */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        disabled={submitting}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="E.g. +254 700 000 000"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all disabled:opacity-60"
                      />
                    </div>

                    {/* Program of Interest */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
                        Class Interest
                      </label>
                      <select
                        disabled={submitting}
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer disabled:opacity-60"
                      >
                        {programsList.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>

                  {/* Message Context */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
                      Your Message *
                    </label>
                    <textarea
                      required
                      disabled={submitting}
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your details, score goals, or schedules request here..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all resize-none disabled:opacity-60"
                    />
                  </div>

                  {submitError && (
                    <div className="bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold rounded-xl p-3.5 flex items-start gap-2.5">
                      <span className="font-extrabold text-rose-500">Error:</span>
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Form submit CTA */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-widest shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200 cursor-pointer transition-all active:scale-98 flex items-center justify-center space-x-2 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                    <CheckCircle2 className="h-10 w-10 animate-pulse" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black font-display text-slate-900">
                      Message Transmitted!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
                      Thank you for your message, <strong className="text-slate-800">{formData.name}</strong>. An advisor has been notified of your interest in our <strong className="text-slate-800">{programsList.find(p => p.value === formData.program)?.label}</strong> track and will reach out shortly.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Office Locations Section Below Form */}
        <div id="contact-offices-section" className="pt-8 border-t border-slate-200/60">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900">
              Visit Our Centers Near You
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Walk in to register for exams, take diagnostic tests, or speak directly with our education consultants at any of our four branch offices.
            </p>
          </div>

          {/* 4 Offices Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {officesList.map((office) => (
              <motion.div
                key={office.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between relative group"
              >
                <div className="space-y-4">
                  
                  {/* Card Header: Title & Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 block mb-1 font-mono">
                        {office.badge}
                      </span>
                      <h4 className="text-lg font-extrabold text-slate-900 font-display group-hover:text-indigo-600 transition-colors">
                        {office.title}
                      </h4>
                    </div>

                    {office.isHeadquarters && (
                      <span className="bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shrink-0 shadow-2xs">
                        HQ
                      </span>
                    )}
                  </div>

                  {/* Location Address */}
                  <div className="flex items-start space-x-2.5 pt-2 border-t border-slate-100">
                    <MapPin className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      {office.address}
                    </p>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start space-x-2.5 text-xs text-slate-500 pt-1">
                    <Clock className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 font-sans">
                      <p className="font-semibold text-slate-800">{office.hoursWeekdays}</p>
                      <p className="text-slate-600">{office.hoursSaturday}</p>
                      <p className="text-[11px] text-slate-400 font-medium">{office.hoursClosed}</p>
                    </div>
                  </div>

                </div>

                {/* Contact Links Block */}
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
                  <a
                    href={`tel:${office.phoneRaw}`}
                    className="flex items-center space-x-2 text-xs font-bold text-slate-700 hover:text-indigo-600 transition-colors group/link"
                  >
                    <Phone className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                    <span className="truncate">{office.phone}</span>
                  </a>

                  <a
                    href={`mailto:${office.email}`}
                    className="flex items-center space-x-2 text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors truncate group/link"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0 group-hover/link:text-indigo-500 transition-colors" />
                    <span className="truncate">{office.email}</span>
                  </a>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

