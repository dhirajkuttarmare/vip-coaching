import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const photos = [
  { src: '/images/img1.jpeg', caption: 'Smart Board – Biology Class', tag: 'Classroom' },
 
  { src: '/images/img3.jpeg', caption: 'Dhiraj Sir – Biology Lecture', tag: 'Faculty' },
  { src: '/images/img15.jpeg', caption: 'sanjay sir - Senior Mathematics Faculty', tag: 'Faculty' },
  { src: '/images/img16.jpeg', caption: 'sneha mam - Physics', tag: 'Faculty' },
  { src: '/images/img4.jpeg', caption: 'Interactive Science Class', tag: 'Classroom' },
  { src: '/images/img14.jpeg', caption: 'Interactive Science Class', tag: 'Classroom' },
  { src: '/images/img6.jpeg', caption: 'Students Engaged in Learning', tag: 'Students' },
  { src: '/images/img23.jpeg', caption: 'Students Engaged in Learning', tag: 'Students' },
  { src: '/images/img17.png', caption: 'VIP Coaching Office', tag: 'Facility' },
  { src: '/images/img19.png', caption: 'VIP Coaching Office', tag: 'Facility' },
  { src: '/images/img20.png', caption: 'VIP Coaching Office', tag: 'Facility' },
  { src: '/images/img7.jpeg', caption: 'Students in Test Session', tag: 'Students' },
  { src: '/images/img11.jpeg', caption: 'Students in Test Session', tag: 'Students' },
 
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);
  const [filter, setFilter] = useState('All');
  const sectionRef = useScrollReveal();

  const tags = ['All', 'Classroom', 'Faculty', 'Students', 'Facility'];
  const filtered = filter === 'All' ? photos : photos.filter(p => p.tag === filter);

  return (
    <section id="gallery" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-10 text-center reveal">
          <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
            <span className="text-xs font-bold tracking-widest text-red-400 uppercase">📸 Our Institute</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl">
            Life at <span className="gradient-text">VIP Coaching</span>
          </h2>
          <p className="max-w-xl mx-auto text-lg text-slate-400 font-dm">
            A glimpse into our vibrant classrooms, dedicated faculty and passionate students.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 reveal">
          {tags.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${filter === t ? 'btn-vip text-white' : 'glass text-slate-400 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((photo, i) => (
            <div key={i} className="cursor-pointer reveal img-card group card-hover"
              style={{height:'200px', transitionDelay:`${i*60}ms`}}
              onClick={() => setLightbox(photo)}>
              <img src={photo.src} alt={photo.caption} className="object-cover w-full h-full" />
              {/* Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 bg-navy-950/0 group-hover:bg-navy-950/50">
                <ZoomIn size={28} className="mb-2 text-white transition-opacity opacity-0 group-hover:opacity-100" />
                <p className="px-2 text-xs font-semibold text-center text-white transition-opacity opacity-0 group-hover:opacity-100">
                  {photo.caption}
                </p>
              </div>
              {/* Tag */}
              <div className="absolute top-2 left-2 glass-red px-2 py-0.5 rounded-md text-xs font-bold text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {photo.tag}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}>
          <button className="absolute z-10 p-3 text-white transition-colors top-4 right-4 glass rounded-xl hover:text-red-400">
            <X size={22} />
          </button>
          <div className="w-full max-w-4xl" onClick={e => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.caption}
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl" />
            <div className="mt-4 text-center">
              <p className="font-semibold text-white">{lightbox.caption}</p>
              <p className="text-sm text-slate-400">VIP Coaching Classes, Butibori</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
export default Gallery;
