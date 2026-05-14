import React, { useState } from 'react';
import { Send, CheckCircle, Clock, User, Phone, BookOpen, GraduationCap } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const AdmissionForm = () => {
  const [form, setForm] = useState({ name:'', phone:'', cls:'', course:'' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useScrollReveal();
  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});
  const handleSubmit = e => {
  e.preventDefault();
  setLoading(true);

  setTimeout(() => {
    setLoading(false);
    setSubmitted(true);

    // 👉 WhatsApp Message Generate
    const message = `🎓 *New Admission Enquiry* %0A
👤 Name: ${form.name} %0A
📞 Phone: ${form.phone} %0A
🏫 Class: ${form.cls} %0A
📚 Course: ${form.course}`;

    // 👉 Open WhatsApp with message
    window.open(`https://wa.me/919823231161?text=${message}`, '_blank');

  }, 1500);
};

  return (
    <section id="admission" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-red-700/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left info */}
          <div className="reveal-left">
            <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
              <GraduationCap size={12} className="text-red-400" />
              <span className="text-xs font-bold tracking-widest text-red-400 uppercase">Admissions Open 2025–26</span>
            </div>
            <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl lg:text-5xl">
              Enroll Now &<br /><span className="gradient-text">Secure Your Seat</span>
            </h2>
            <p className="text-lg leading-relaxed text-slate-400 font-dm mb-7">
              Take the first step toward academic excellence. Fill in the form — our team will contact you within 24 hours for a <strong className="text-white">FREE counseling session</strong>.
            </p>
            <div className="mb-8 space-y-3">
              {[
                {icon:CheckCircle, text:'Free counseling session — no obligation', c:'text-emerald-400'},
                {icon:CheckCircle, text:'Separate expert faculty for every subject', c:'text-emerald-400'},
                {icon:CheckCircle, text:'Smart board classes + weekly test schedule', c:'text-emerald-400'},
                {icon:Clock, text:'Response within 24 hours guaranteed', c:'text-azure-400'},
              ].map((item,i)=>(
                <div key={i} className="flex items-center gap-3">
                  <item.icon size={16} className={item.c} />
                  <span className="text-sm text-slate-300 font-dm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Seat availability */}
            <div className="p-5 glass-red rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-red-400">Seats Filling Fast – 2025–26</span>
                <span className="text-sm font-bold text-white">Limited!</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden mb-2">
                <div className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-400 animate-pulse-slow" style={{width:'75%'}} />
              </div>
              <p className="text-xs text-slate-500">⚠️ Batches filling up fast. Secure your seat today!</p>
              <div className="flex flex-col gap-1 mt-3">
                <a href="tel:9595640005" className="text-sm font-bold text-red-400 hover:underline">📞 95956 40005</a>
                <a href="tel:9730478980" className="text-sm font-bold text-red-400 hover:underline">📞 97304 78980</a>
                <a href="tel:9823231161" className="text-sm font-bold text-red-400 hover:underline">📞 98232 31161</a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal-right">
            {!submitted ? (
              <div className="relative p-8 overflow-hidden glass rounded-3xl">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-amber-500" />
                <h3 className="mb-6 text-xl font-bold text-white font-sora">📝 Submit Your Application</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold tracking-wider uppercase text-slate-400">Student Name *</label>
                    <div className="relative">
                      <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input type="text" name="name" required value={form.name} onChange={handleChange}
                        placeholder="Enter student's full name"
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-dm" />
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold tracking-wider uppercase text-slate-400">Phone Number *</label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-dm" />
                    </div>
                  </div>
                  {/* Class */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold tracking-wider uppercase text-slate-400">Current Class *</label>
                    <div className="relative">
                      <BookOpen size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-10" />
                      <select name="cls" required value={form.cls} onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-dm appearance-none cursor-pointer">
                        <option value="">Select Class</option>
                        <option>Class 8</option><option>Class 9</option><option>Class 10</option>
                        <option>Class 11 – Science</option><option>Class 12 – Science</option>
                        <option>Class 11/12 – General Science</option>
                      </select>
                    </div>
                  </div>
                  {/* Course */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold tracking-wider uppercase text-slate-400">Course Interested In *</label>
                    <div className="relative">
                      <GraduationCap size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-10" />
                      <select name="course" required value={form.course} onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-dm appearance-none cursor-pointer">
                        <option value="">Select Course</option>
                        <option>8th–10th Foundation (State + CBSE)</option>
                        <option>11th–12th JEE Preparation</option>
                        <option>11th–12th NEET Preparation</option>
                        <option>11th–12th MHT-CET</option>
                        <option>11th–12th Nursing CET</option>
                        <option>11th–12th General Science</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" disabled={loading}
                    className="flex items-center justify-center w-full gap-2 py-4 mt-2 text-base font-bold text-white btn-vip rounded-xl disabled:opacity-70">
                    {loading ? (
                      <><div className="w-4 h-4 border-2 rounded-full border-white/30 border-t-white animate-spin" /><span>Submitting...</span></>
                    ) : (<><span>Submit Application</span><Send size={15} /></>)}
                  </button>
                  <p className="text-xs text-center text-slate-500 font-dm">🔒 Your information is 100% secure. No spam.</p>
                </form>
              </div>
            ) : (
              <div className="p-10 text-center glass rounded-3xl">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/20">
                  <CheckCircle size={40} className="text-emerald-400" />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-white font-sora">Application Submitted! 🎉</h3>
                <p className="mb-6 text-slate-400 font-dm">
                  Thank you, <strong className="text-white">{form.name}</strong>! Our team will contact you at <strong className="text-red-400">{form.phone}</strong> within <strong className="text-white">24 hours</strong>.
                </p>
                <div className="px-5 py-3 mb-4 text-sm font-medium text-red-400 glass-red rounded-xl">
                  📞 For immediate response, call us at{' '}
                  <a href="tel:9823231161" className="font-bold text-white hover:underline">98232 31161</a>
                </div>
                <a href="https://wa.me/919823231161?text=Hi! I just submitted an application on your website."
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center w-full gap-2 py-3 text-sm font-bold text-white btn-whatsapp rounded-xl">
                  💬 Also message us on WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
export default AdmissionForm;
