import React from 'react';
import { MessageCircle, ArrowRight, Phone } from 'lucide-react';

const WhatsAppCTA = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#071a0e] via-[#0d3b22] to-[#071a0e]" />
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle,rgba(37,211,102,1) 1px,transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#25d366]/10 rounded-full blur-3xl" />
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#25d366]/10 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-3xl bg-[#25d366] flex items-center justify-center shadow-2xl animate-float"
            style={{ boxShadow: '0 0 60px rgba(37,211,102,0.45)' }}>
            <MessageCircle size={40} className="text-white fill-white" />
          </div>
        </div>

        <h2 className="font-sora text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Have Questions? Chat With Us <br className="hidden sm:block" />Instantly on WhatsApp!
        </h2>
        <p className="text-green-200/70 text-lg font-dm mb-8 max-w-xl mx-auto">
          Get instant answers about courses, batch timings, fees and admission process.
          Our team responds <strong className="text-white">within minutes</strong>!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
          <a
            href="https://wa.me/919823231161?text=Hi! I have a query about admissions at VIP Coaching Classes, Butibori."
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25d366] hover:bg-[#20bb5a] text-white font-bold text-base px-10 py-4 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
            style={{ boxShadow: '0 8px 30px rgba(37,211,102,0.35)' }}>
            <MessageCircle size={20} className="fill-white" />
            Chat Now on WhatsApp
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="tel:9595640005"
            className="inline-flex items-center gap-3 glass text-white font-bold text-base px-8 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            style={{ border: '1px solid rgba(37,211,102,0.3)' }}>
            <Phone size={18} />
            Call: 95956 40005
          </a>
        </div>

        <p className="text-green-300/50 text-sm font-dm">
          ⚡ Average response time: under 5 minutes · Available Mon–Sat 8 AM – 8 PM
        </p>
      </div>
    </section>
  );
};
export default WhatsAppCTA;
