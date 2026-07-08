import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const secondRef = useRef(null);
  const minuteRef = useRef(null);
  const hourRef = useRef(null);
  const scrollContainerRef = useRef(null);

import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedWatch, setSelectedWatch] = useState(null); // Tracks which watch image is zoomed in
  const secondRef = useRef(null);
  const minuteRef = useRef(null);
  const hourRef = useRef(null);
  const scrollContainerRef = useRef(null);


  import chronoImg from '../assets/chrono.jpg';
import logImg from '../assets/log.jpg';
import runImg from '../assets/run.jpg';

const watches = [
  { id: 1, name: "Timyx joy-chrono", price: "$1,200", description: "...", image: chronoImg },
  { id: 2, name: "Timyx joy-log", price: "$1,450", description: "...", image: logImg },
  { id: 3, name: "Timyx joy-run", price: "$1,600", description: "...", image: runImg },
];


  // Smooth clock hands physics + scroll gravity
  useEffect(() => {
    if (currentPage !== 'home') return;
    const handleScrollAndClock = () => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const secs = now.getSeconds();
      const mins = now.getMinutes();
      const hrs = now.getHours();

      let secsDeg = ((secs + ms / 1000) / 60) * 360;
      const minsDeg = ((mins + secs / 60) / 60) * 360;
      const hrsDeg = (((hrs % 12) + mins / 60) / 12) * 360;

      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        const gravityPull = Math.min(scrollTop * 0.5, 180);
        secsDeg = secsDeg + gravityPull;
      }

      if (secondRef.current) secondRef.current.style.transform = `rotate(${secsDeg}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${minsDeg}deg)`;
      if (hourRef.current) hourRef.current.style.transform = `rotate(${hrsDeg}deg)`;
    };

    window.addEventListener('scroll', handleScrollAndClock);
    const interval = setInterval(handleScrollAndClock, 16);

    return () => {
      window.removeEventListener('scroll', handleScrollAndClock);
      clearInterval(interval);
    };
  }, [currentPage]);

  return (
    <div ref={scrollContainerRef} className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-900/30 selection:text-amber-200">
      
      {/* NAVIGATION BAR */}
      <nav className="w-full border-b border-stone-900/40 bg-stone-950/70 backdrop-blur-xl fixed top-0 z-50 px-8 py-4 flex justify-between items-center">
        <div className="text-xl font-extralight tracking-[0.3em] uppercase text-amber-100/90 cursor-pointer" onClick={() => setCurrentPage('home')}>
          Timyx
        </div>
        <div className="flex space-x-8 text-xs tracking-widest uppercase">
          <button onClick={() => setCurrentPage('home')} className={`transition-all duration-300 ${currentPage === 'home' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Home</button>
          <button onClick={() => setCurrentPage('library')} className={`transition-all duration-300 ${currentPage === 'library' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Library</button>
          <button onClick={() => setCurrentPage('store')} className={`transition-all duration-300 ${currentPage === 'store' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Store</button>
          <button onClick={() => setCurrentPage('contact')} className={`transition-all duration-300 ${currentPage === 'contact' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Contact</button>
        </div>
      </nav>

      {/* RENDER CONTENT */}
      <main className="flex-grow pt-16">
        
        {/* 1. HOME PAGE */}
        {currentPage === 'home' && (
          <div className="w-full flex flex-col items-center py-20 text-center px-4">
            <h1 className="text-4xl font-extralight tracking-[0.35em] uppercase text-amber-100/90 mb-4">Timyx Atelier</h1>
            <p className="text-stone-500 text-xs tracking-[0.25em] uppercase mb-12">Scroll down to alter needle gravity</p>
            
            <div className="relative w-80 h-80 rounded-full border border-stone-800 bg-stone-900/20 backdrop-blur-md shadow-2xl flex items-center justify-center group transition-all duration-1000 hover:border-amber-500/20">
              <div className="absolute inset-4 rounded-full border border-stone-900/60 bg-gradient-to-tr from-stone-950 to-stone-900/10 shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-amber-400 z-30 shadow-xl" />
              <div ref={hourRef} className="absolute inset-0 flex justify-center origin-center z-10"><div className="w-1.5 h-20 bg-stone-400 rounded-full mt-20 shadow-md" /></div>
              <div ref={minuteRef} className="absolute inset-0 flex justify-center origin-center z-10"><div className="w-1 h-28 bg-stone-200 rounded-full mt-12 shadow-md" /></div>
              <div ref={secondRef} className="absolute inset-0 flex justify-center origin-center z-20"><div className="w-0.5 h-32 bg-amber-500 rounded-full mt-8" /></div>
            </div>
          </div>
        )}

        {/* 2. LIBRARY PAGE WITH VIDEO BANNER & IMAGE ZOOM CLICK */}
        {currentPage === 'library' && (
          <div className="w-full flex flex-col items-center">
            <div className="relative w-full h-[45vh] bg-stone-900 overflow-hidden flex items-center justify-center border-b border-stone-900">
              <video autoPlay loop muted playsInline className="absolute w-full h-full object-cover opacity-40 filter brightness-75 contrast-125 mix-blend-luminosity">
                <source src="/hero-banner.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-950 pointer-events-none" />
              <div className="relative z-10 text-center px-4">
                <h2 className="text-3xl md:text-5xl font-extralight tracking-[0.4em] uppercase text-stone-100 drop-shadow-2xl">The Catalog</h2>
                <p className="text-[10px] tracking-[0.3em] text-amber-200/60 uppercase mt-3">Click any piece to analyze mechanics</p>
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className="w-full max-w-5xl mx-auto px-8 py-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {watches.map(watch => (
                  <div key={watch.id} className="group flex flex-col items-center text-center">
                    {/* Clicking this container activates the large view */}
                    <div 
                      onClick={() => setSelectedWatch(watch)}
                      className="w-64 h-64 overflow-hidden rounded-2xl bg-stone-900/40 border border-stone-900 flex items-center justify-center p-6 mb-6 transition-all duration-500 hover:border-amber-500/40 hover:bg-stone-900/80 cursor-zoom-in relative"
                    >
                      <img 
                        src={watch.image} 
                        alt={watch.name} 
                        className="max-w-full max-h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105" 
                      />
                    </div>
                    <h3 className="text-lg font-light tracking-widest mb-1">{watch.name}</h3>
                    <span className="text-amber-400/90 text-sm font-mono tracking-wider mb-3">{watch.price}</span>
                    <p className="text-xs text-stone-500 leading-relaxed max-w-[250px]">{watch.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. STORE PAGE */}
        {currentPage === 'store' && (
          <div className="w-full max-w-5xl mx-auto px-8 py-12">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-center mb-16 text-stone-400">Boutique Checkout</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {watches.map(watch => (
                <div key={watch.id} className="border border-stone-900/60 bg-gradient-to-b from-stone-900/40 to-stone-950 p-8 rounded-2xl flex flex-col justify-between items-center text-center shadow-xl">
                  <div className="w-48 h-48 flex items-center justify-center mb-4 cursor-zoom-in" onClick={() => setSelectedWatch(watch)}>
                    <img src={watch.image} alt={watch.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="w-full">
                    <h3 className="text-md font-light tracking-widest mb-1">{watch.name}</h3>
                    <p className="text-xs text-amber-400/80 mb-6 font-mono font-semibold">{watch.price}</p>
                    <button onClick={() => alert(`${watch.name} allocated to reserve.`)} className="w-full py-3 bg-stone-900 hover:bg-amber-500 text-amber-100 hover:text-stone-950 font-medium text-xs tracking-widest uppercase rounded-xl border border-stone-800 transition-all">
                      Acquire Piece
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. CONTACT PAGE */}
        {currentPage === 'contact' && (
          <div className="w-full max-w-md mx-auto px-4 py-12">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-center mb-4 text-stone-400">Atelier Inquiry</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert("Transmission established."); }} className="space-y-6">
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-500 mb-2">Full Identity</label>
                <input type="text" required className="w-full bg-stone-900/30 border border-stone-900 rounded-xl p-4 text-sm text-stone-100 focus:outline-none focus:border-amber-500/40" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-500 mb-2">Secure Email</label>
                <input type="email" required className="w-full bg-stone-900/30 border border-stone-900 rounded-xl p-4 text-sm text-stone-100 focus:outline-none focus:border-amber-500/40" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-500 mb-2">Message</label>
                <textarea rows="4" required className="w-full bg-stone-900/30 border border-stone-900 rounded-xl p-4 text-sm text-stone-100 focus:outline-none focus:border-amber-500/40 resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-stone-900 hover:bg-amber-500/10 text-amber-100 font-light text-xs tracking-widest uppercase rounded-xl border border-stone-800 transition-all">
                Transmit Message
              </button>
            </form>
          </div>
        )}

      </main>

      {/* ULTRA LUXURY INTERACTIVE LIGHTBOX MODAL */}
      {selectedWatch && (
        <div 
          className="fixed inset-0 bg-stone-950/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-4 transition-all duration-500"
          onClick={() => setSelectedWatch(null)} // Click black background to close
        >
          {/* Close Indicator */}
          <button className="absolute top-8 right-8 text-stone-500 hover:text-amber-400 text-xs tracking-[0.3em] uppercase transition-colors">
            ✕ Close View
          </button>
          
          {/* Large Image Frame */}
          <div className="max-w-3xl max-h-[70vh] flex items-center justify-center p-4 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedWatch.image} 
              alt={selectedWatch.name} 
              className="max-w-full max-h-[65vh] object-contain filter drop-shadow-[0_30px_50px_rgba(0,0,0,0.9)]"
            />
          </div>

          {/* Expanded Metadata */}
          <div className="text-center mt-6 max-w-md px-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-extralight tracking-widest text-amber-100">{selectedWatch.name}</h3>
            <p className="text-amber-400 font-mono text-sm mt-1 mb-4">{selectedWatch.price}</p>
            <p className="text-xs text-stone-400 leading-relaxed tracking-wide">{selectedWatch.description}</p>
          </div>
        </div>
      )}

      <footer className="w-full py-12 border-t border-stone-900/30 text-center text-[10px] tracking-[0.4em] text-stone-600 uppercase">
        © 2026 Timyx Atelier. All Rights Reserved.
      </footer>
    </div>
  );
}
  // Smooth clock hands physics + scroll gravity
  useEffect(() => {
    const handleScrollAndClock = () => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const secs = now.getSeconds();
      const mins = now.getMinutes();
      const hrs = now.getHours();

      let secsDeg = ((secs + ms / 1000) / 60) * 360;
      const minsDeg = ((mins + secs / 60) / 60) * 360;
      const hrsDeg = (((hrs % 12) + mins / 60) / 12) * 360;

      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        const gravityPull = Math.min(scrollTop * 0.5, 180);
        secsDeg = secsDeg + gravityPull;
      }

      if (secondRef.current) secondRef.current.style.transform = `rotate(${secsDeg}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${minsDeg}deg)`;
      if (hourRef.current) hourRef.current.style.transform = `rotate(${hrsDeg}deg)`;
    };

    window.addEventListener('scroll', handleScrollAndClock);
    const interval = setInterval(handleScrollAndClock, 16);

    return () => {
      window.removeEventListener('scroll', handleScrollAndClock);
      clearInterval(interval);
    };
  }, []);

  return (
    <div ref={scrollContainerRef} className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-900/30 selection:text-amber-200">
      
      {/* NAVIGATION BAR */}
      <nav className="w-full border-b border-stone-900/40 bg-stone-950/70 backdrop-blur-xl fixed top-0 z-50 px-8 py-4 flex justify-between items-center">
        <div className="text-xl font-extralight tracking-[0.3em] uppercase text-amber-100/90 cursor-pointer" onClick={() => setCurrentPage('home')}>
          Timyx
        </div>
        <div className="flex space-x-8 text-xs tracking-widest uppercase">
          <button onClick={() => setCurrentPage('home')} className={`transition-all duration-300 ${currentPage === 'home' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Home</button>
          <button onClick={() => setCurrentPage('library')} className={`transition-all duration-300 ${currentPage === 'library' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Library</button>
          <button onClick={() => setCurrentPage('store')} className={`transition-all duration-300 ${currentPage === 'store' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Store</button>
          <button onClick={() => setCurrentPage('contact')} className={`transition-all duration-300 ${currentPage === 'contact' ? 'text-amber-400' : 'text-stone-400 hover:text-stone-100'}`}>Contact</button>
        </div>
      </nav>

      {/* RENDER CONTENT */}
      <main className="flex-grow pt-16">
        
        {/* 1. HOME PAGE */}
        {currentPage === 'home' && (
          <div className="w-full flex flex-col items-center py-20 text-center px-4">
            <h1 className="text-4xl font-extralight tracking-[0.35em] uppercase text-amber-100/90 mb-4">
              Timyx 
            </h1>
            <p className="text-stone-500 text-xs tracking-[0.25em] uppercase mb-12">Scroll down to alter needle gravity</p>
            
            {/* Clock mechanism */}
            <div className="relative w-80 h-80 rounded-full border border-stone-800 bg-stone-900/20 backdrop-blur-md shadow-2xl flex items-center justify-center group transition-all duration-1000 hover:border-amber-500/20">
              <div className="absolute inset-4 rounded-full border border-stone-900/60 bg-gradient-to-tr from-stone-950 to-stone-900/10 shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-amber-400 z-30 shadow-xl" />
              <div ref={hourRef} className="absolute inset-0 flex justify-center origin-center z-10">
                <div className="w-1.5 h-20 bg-stone-400 rounded-full mt-20 shadow-md" />
              </div>
              <div ref={minuteRef} className="absolute inset-0 flex justify-center origin-center z-10">
                <div className="w-1 h-28 bg-stone-200 rounded-full mt-12 shadow-md" />
              </div>
              <div ref={secondRef} className="absolute inset-0 flex justify-center origin-center z-20">
                <div className="w-0.5 h-32 bg-amber-500 rounded-full mt-8" />
              </div>
            </div>
            
            <div className="h-[60vh] mt-12 flex items-center justify-center">
              <p className="text-stone-600 text-xs tracking-[0.25em] italic max-w-xs leading-relaxed">
                As you scroll deeper, kinetic forces shift the natural mechanical balance of the second needle.
              </p>
            </div>
          </div>
        )}

        {/* 2. LIBRARY PAGE WITH CINEMATIC VIDEO BANNER */}
        {currentPage === 'library' && (
          <div className="w-full flex flex-col items-center">
            {/* VIDEO BANNER */}
            <div className="relative w-full h-[45vh] bg-stone-900 overflow-hidden flex items-center justify-center border-b border-stone-900">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="absolute w-full h-full object-cover opacity-40 filter brightness-75 contrast-125 mix-blend-luminosity"
              >
                <source src="/hero-banner.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-950 pointer-events-none" />
              
              <div className="relative z-10 text-center px-4">
                <h2 className="text-3xl md:text-5xl font-extralight tracking-[0.4em] uppercase text-stone-100 drop-shadow-2xl">
                  The Catalog
                </h2>
                <p className="text-[10px] tracking-[0.3em] text-amber-200/60 uppercase mt-3">
                  Liquid movement meets curated precision
                </p>
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className="w-full max-w-5xl mx-auto px-8 py-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {watches.map(watch => (
                  <div key={watch.id} className="group flex flex-col items-center text-center">
                    <div className="w-64 h-64 overflow-hidden rounded-2xl bg-stone-900/40 border border-stone-900 flex items-center justify-center p-6 mb-6 transition-all duration-700 group-hover:border-amber-500/20 group-hover:scale-105 relative">
                      <img 
                        src={watch.image} 
                        alt={watch.name} 
                        className="max-w-full max-h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)] relative z-10" 
                        onError={(e) => { e.currentTarget.style.display='none'; }} 
                      />
                      <span className="absolute text-stone-800 text-[10px] tracking-widest uppercase z-0">[ {watch.name} Image ]</span>
                    </div>
                    <h3 className="text-lg font-light tracking-widest mb-1">{watch.name}</h3>
                    <span className="text-amber-400/90 text-sm font-mono tracking-wider mb-3">{watch.price}</span>
                    <p className="text-xs text-stone-500 leading-relaxed max-w-[250px]">{watch.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. STORE PAGE */}
        {currentPage === 'store' && (
          <div className="w-full max-w-5xl mx-auto px-8 py-12">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-center mb-16 text-stone-400">Boutique Checkout</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {watches.map(watch => (
                <div key={watch.id} className="border border-stone-900/60 bg-gradient-to-b from-stone-900/40 to-stone-950 p-8 rounded-2xl flex flex-col justify-between items-center text-center shadow-xl hover:border-stone-800 transition-colors">
                  <div className="w-48 h-48 flex items-center justify-center mb-4 relative">
                    <img src={watch.image} alt={watch.name} className="max-w-full max-h-full object-contain relative z-10" onError={(e) => { e.currentTarget.style.display='none'; }} />
                    <span className="absolute text-stone-800 text-[10px] tracking-widest uppercase z-0">[ Watch Asset ]</span>
                  </div>
                  <div className="w-full">
                    <h3 className="text-md font-light tracking-widest mb-1">{watch.name}</h3>
                    <p className="text-xs text-amber-400/80 mb-6 font-mono font-semibold">{watch.price}</p>
                    <button onClick={() => alert(`${watch.name} allocated to reserve order.`)} className="w-full py-3 bg-stone-900 hover:bg-amber-500 text-amber-100 hover:text-stone-950 font-medium text-xs tracking-widest uppercase rounded-xl border border-stone-800 hover:border-transparent transition-all duration-300">
                      Acquire Piece
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. CONTACT PAGE */}
        {currentPage === 'contact' && (
          <div className="w-full max-w-md mx-auto px-4 py-12">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-center mb-4 text-stone-400">Atelier Inquiry</h2>
            <p className="text-xs text-stone-500 tracking-wider text-center mb-12">Connect directly with our watchmakers.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Transmission established. Timyx will respond shortly."); }} className="space-y-6">
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-500 mb-2">Full Identity</label>
                <input type="text" required className="w-full bg-stone-900/30 border border-stone-900 rounded-xl p-4 text-sm text-stone-100 focus:outline-none focus:border-amber-500/40 transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-500 mb-2">Secure Email</label>
                <input type="email" required className="w-full bg-stone-900/30 border border-stone-900 rounded-xl p-4 text-sm text-stone-100 focus:outline-none focus:border-amber-500/40 transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-500 mb-2">Message Description</label>
                <textarea rows="4" required className="w-full bg-stone-900/30 border border-stone-900 rounded-xl p-4 text-sm text-stone-100 focus:outline-none focus:border-amber-500/40 transition-colors resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-stone-900 hover:bg-amber-500/10 text-amber-100 font-light text-xs tracking-widest uppercase rounded-xl border border-stone-800 transition-all duration-500">
                Transmit Message
              </button>
            </form>
          </div>
        )}

      </main>

      <footer className="w-full py-12 border-t border-stone-900/30 text-center text-[10px] tracking-[0.4em] text-stone-600 uppercase">
        © 2026 Timyx. All Rights Reserved.
      </footer>
    </div>
  );
}