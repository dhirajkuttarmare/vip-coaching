import React from 'react';
import { Monitor, Brain, FlaskConical, ClipboardCheck, Shield, Users, CheckCircle2, BookOpen } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const features = [
  { icon: Monitor, title: 'Video Lectures on Smart Board', desc: 'Modern smart boards for visual, interactive learning that makes complex concepts easy to understand.', color: 'from-red-600 to-red-800' },
  { icon: Brain, title: 'Superbrain Yoga & Meditation', desc: 'Pre-lecture group meditation & Superbrain Yoga sessions for better focus, memory and stress management.', color: 'from-indigo-500 to-purple-700' },
  { icon: ClipboardCheck, title: 'Weekly Test Schedule', desc: 'Pre-planned yearly exam schedule with regular weekly tests, revision sessions and doubt-clearing classes.', color: 'from-emerald-500 to-teal-700' },
  { icon: FlaskConical, title: 'IITians / NITians / Doctor Faculty', desc: 'For JEE & NEET batches we bring IITians, NITians and experienced Doctors as expert guest faculty.', color: 'from-amber-500 to-orange-600' },
  { icon: Users, title: 'Small Batches', desc: 'Limited students per batch to ensure every student gets personal attention and individualized guidance.', color: 'from-azure-500 to-blue-700' },
  { icon: Shield, title: 'CCTV Surveillance', desc: 'Well-furnished classrooms with 24×7 CCTV monitoring for a safe and secure learning environment.', color: 'from-slate-500 to-slate-700' },
  { icon: BookOpen, title: 'PYQ Modules for Entrance', desc: 'Providing curated modules with Previous Year Questions for JEE, NEET & MHT-CET entrance preparation.', color: 'from-pink-500 to-rose-700' },
  { icon: CheckCircle2, title: 'Career Guidance from Experts', desc: 'Separate expert sessions for career counseling helping students choose the right path after 12th.', color: 'from-cyan-500 to-blue-700' },
];

const highlights = [
  'Separate faculty for each subject',
  'Online + Offline tests available',
  'Revision + Doubt sessions after every chapter',
  'Pre-planned yearly schedule of exams',
  'Practical teaching methodology',
  'Parent feedback and progress reports',
];

const About = () => {
  const sectionRef = useScrollReveal();
  return (
    <section id="about" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute right-0 rounded-full top-1/2 w-80 h-80 bg-red-700/5 blur-3xl" />

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
            <span className="text-xs font-bold tracking-widest text-red-400 uppercase">Why VIP?</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl lg:text-5xl">
            Our <span className="gradient-text">Salient Features</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed text-slate-400 font-dm">
            VIP Coaching Classes is built on a foundation of innovation, discipline and results.
            Every feature is designed to give students the <span className="font-medium text-red-400">VIP treatment</span> they deserve.
          </p>
        </div>

        {/* Feature cards 4-col grid */}
        <div className="grid grid-cols-1 gap-5 mb-16 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div key={i} className="relative p-5 overflow-hidden reveal glass rounded-2xl card-hover group"
              style={{transitionDelay:`${i*70}ms`}}>
              <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <f.icon size={20} className="text-white" />
              </div>
              <h3 className="mb-2 text-sm font-bold leading-tight text-white font-sora">{f.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400 font-dm">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Two-column: image + highlights */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="reveal-left">
            <div className="relative overflow-hidden rounded-3xl" style={{height:'360px'}}>
           <video autoPlay muted loop playsInline className="object-cover w-full h-full">
  <source src="/video/vip_coaching_web_optimized.mp4" type="video/mp4" />
</video>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-3 reveal-right">
            <h3 className="mb-2 text-2xl font-bold text-white font-sora">
              Everything Designed for <span className="gradient-text-blue">Your Success</span>
            </h3>
            <p className="mb-5 leading-relaxed text-slate-400 font-dm">
              At VIP Coaching Classes, every detail of our system — from meditation before lectures to IITian guest faculty — is designed to maximize student potential.
            </p>
            {highlights.map((item, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-3 glass rounded-xl card-hover">
                <CheckCircle2 size={16} className="text-red-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-300 font-dm">{item}</span>
              </div>
            ))}
            <button onClick={() => document.getElementById('admission')?.scrollIntoView({behavior:'smooth'})}
              className="w-full px-6 py-3 mt-4 text-sm font-semibold text-white btn-vip rounded-xl sm:w-auto">
              <span>Book Free Counseling →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
