import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const contactDetails = [
  {
    icon: MapPin,
    label: 'Address',
    lines: ['IRA Square, Vaibhav Complex – 2,', 'Block No. 31, Above Aai Sabhagruh,', 'Butibori, Nagpur – 441108'],
    color: 'from-red-600 to-red-800',
link: 'https://maps.app.goo.gl/Kjs9BxcJSwqMkF7R8?g_st=aw',
  },
  {
    icon: Phone,
    label: 'Phone Numbers',
    lines: ['95956 40005', '97304 78980', '98232 31161'],
    color: 'from-emerald-500 to-teal-700',
    link: 'tel:9595640005',
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['subodhganvir9595@gmail.com', 'dhirajkuttarmare3@gmail.com'],
    color: 'from-azure-500 to-blue-700',
    link: 'mailto:subodhganvir9595@gmail.com',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    lines: ['Mon – Sat: 8:00 AM – 8:00 PM', 'Sunday: 10:00 AM – 2:00 PM'],
    color: 'from-amber-500 to-orange-600',
    link: null,
  },
];

const Contact = () => {
  const sectionRef = useScrollReveal();
  return (
    <section id="contact" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute left-0 rounded-full top-1/3 w-72 h-72 bg-red-700/4 blur-3xl" />

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
            <MapPin size={12} className="text-red-400" />
            <span className="text-xs font-bold tracking-widest text-red-400 uppercase">Find Us</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl lg:text-5xl">
            Location & <span className="gradient-text">Contact</span>
          </h2>
          <p className="max-w-xl mx-auto text-lg text-slate-400 font-dm">
            Visit us at Butibori, Nagpur or reach out through any channel below — we're always happy to help!
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          {/* Contact cards */}
          <div className="space-y-4 reveal-left">
            {contactDetails.map((item, i) => (
              <div key={i}
                className={`glass rounded-2xl p-5 flex items-start gap-4 card-hover ${item.link ? 'cursor-pointer group' : ''}`}
                onClick={() => item.link && window.open(item.link)}>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <item.icon size={18} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="mb-1 text-xs font-bold tracking-wider uppercase text-slate-500">{item.label}</div>
                  {item.lines.map((line, j) => (
                    <div key={j} className="text-sm leading-relaxed text-slate-200 font-dm">{line}</div>
                  ))}
                </div>
                {item.link && <Navigation size={14} className="mt-1 text-red-400 transition-opacity opacity-0 group-hover:opacity-100" />}
              </div>
            ))}

            {/* Visit + Call CTAs */}
            <a href="https://maps.app.goo.gl/Kjs9BxcJSwqMkF7R8?g_st=aw"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center w-full gap-2 py-4 text-sm font-bold text-white rounded-2xl btn-vip">
              <span>Get Directions – Visit Our Center</span>
              <Navigation size={15} />
            </a>

            {/* Mobile click-to-call */}
            <a href="tel:9595640005"
              className="items-center justify-center w-full gap-2 py-4 text-sm font-bold text-white transition-colors mobile-call rounded-2xl bg-emerald-600 hover:bg-emerald-500">
              <Phone size={15} /> Click to Call Now – 95956 40005
            </a>
          </div>

          {/* Map + Office photo */}
          <div className="space-y-5 reveal-right">
            {/* Google Maps embed – Butibori, Nagpur */}
            <div className="relative overflow-hidden glass rounded-2xl" style={{ height: '320px' }}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-orange-500" />
              <iframe
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3726.6151085565175!2d78.9953240747118!3d20.927799291239598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd497dd56887487%3A0x74d9dd30cbafa5b4!2sVIP%20COACHING%20CLASSES!5e0!3m2!1sen!2sin!4v1778720470060!5m2!1sen!2sin" 
                width="100%" height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VIP Coaching Classes – Butibori, Nagpur"
              />
            </div>

            {/* Office photo */}
            <div className="relative overflow-hidden glass rounded-2xl group" style={{ height: '180px' }}>
              <img src="/images/img5.jpeg" alt="VIP Coaching Classes – Office"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: 'center' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
              <div className="absolute bottom-3 left-4">
                <p className="text-xs font-bold text-red-400">🏫 VIP Coaching Classes Office</p>
                <p className="text-sm font-semibold text-white">Vaibhav Complex, Butibori, Nagpur</p>
              </div>
            </div>

            <div className="px-4 py-3 text-center glass rounded-xl">
              <p className="text-sm text-slate-400 font-dm">
                📍 Easily reachable from <span className="font-medium text-red-400">Butibori MIDC, Hingna & Wardha Road</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;
