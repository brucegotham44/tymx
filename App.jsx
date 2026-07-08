import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const secondRef = useRef(null);
  const minuteRef = useRef(null);
  const hourRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const watches = [
    { 
      id: 1, 
      name: "Timyx joy-chrono", 
      price: "₹12,000", 
      description: "The soul of mechanical purity. Deep obsidian dial with brushed luxury gold metrics and triple sub-dial arrays.", 
      bgGradient: "from-cyan-950 via-teal-900 to-slate-950",
      image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=600"
    },
    { 
      id: 2, 
      name: "Timyx joy-log", 
      price: "₹14,450", 
      description: "Stealth aesthetics meets timeless elegance. Clean sunray silver-white watch face paired with a luxury alligator leather strap.", 
      bgGradient: "from-slate-900 via-sky-950 to-neutral-950",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600"
    },
    { 
      id: 3, 
      name: "Timyx joy-run", 
      price: "₹16,000", 
      description: "A celebration of modern endurance. Matte charcoal profile casing accented with striking sports tachymeter arrays.", 
      bgGradient: "from-teal-950 via-emerald-950 to-stone-950",
      image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=600"
    },
  ];

  useEffect(() => {
    const handleClock = () => {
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
        secsDeg = secsDeg + Math.min(scrollTop * 0.4, 150);
      }

      if (secondRef.current) secondRef.current.style.transform = `rotate(${secsDeg}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${minsDeg}deg)`;
      if (hourRef.current) hourRef.current.style.transform = `rotate(${hrsDeg}deg)`;
    };

    const interval = setInterval(handleClock, 16);
    window.addEventListener('scroll', handleClock);
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleClock);
    };
  }, []);

  const handleAcquireRedirect = (watch) => {
    setSelectedWatch(watch);
    setOrderComplete(false);
    setCurrentPage('store');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={scrollContainerRef} className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-500/30 selection:text-teal-200">
      
      {/* GLOSSY NAV BAR */}
      <nav className="w-full border-b border-teal-500/10 bg-slate-950/60 backdrop-blur-2xl fixed top-0 z-40 px-8 py-4 flex justify-between items-center shadow-[0_1px_20px_rgba(20,184,166,0.05)]">
        <div className="text-xl font-extralight tracking-[0.4em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-400 cursor-pointer" onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          Timyx
        </div>
        <div className="flex space-x-8 text-xs tracking-widest uppercase">
          {['home', 'store', 'contact'].map(page => (
            <button 
              key={page}
              onClick={() => { setCurrentPage(page); if(page === 'home') window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className={`transition-all duration-300 relative py-1 ${currentPage === page ? 'text-teal-400 font-light' : 'text-slate-400 hover:text-slate-100'}`}
            >
              {page === 'home' ? 'Home & Library' : page}
              {currentPage === page && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500 to-blue-500 shadow-[0_0_8px_#14b8a6]" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* RENDER CONTENT */}
      <main className="flex-grow pt-16">
        
        {/* 1. HOME & LIBRARY PAGE (SCROLL DOWN CONNECTED) */}
        {currentPage === 'home' && (
          <div className="w-full">
            {/* HERO CLOCK SECTION */}
            <div className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4 relative">
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/5 blur-[120px] pointer-events-none" />
              <h1 className="text-4xl md:text-5xl font-extralight tracking-[0.4em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-teal-100 to-cyan-200 mb-3">Timyx Atelier</h1>
              <p className="text-slate-500 text-[10px] tracking-[0.3em] uppercase mb-12">Interact scroll metrics to disrupt structural gravity</p>
              
              {/* GLOSSY CLOCK CORE */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border border-teal-500/20 bg-gradient-to-b from-slate-900/40 to-slate-950/80 backdrop-blur-xl shadow-[0_0_50px_rgba(20,184,166,0.1)] flex items-center justify-center group overflow-hidden mb-8">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-teal-500/5 to-transparent opacity-60 pointer-events-none" />
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-b from-white/10 to-transparent rotate-45 pointer-events-none" />
                
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 z-30 shadow-[0_0_10px_#14b8a6]" />
                <div ref={hourRef} className="absolute inset-0 flex justify-center origin-center z-10"><div className="w-1.5 h-20 bg-slate-400 rounded-full mt-20 shadow-md" /></div>
                <div ref={minuteRef} className="absolute inset-0 flex justify-center origin-center z-10"><div className="w-1 h-28 bg-cyan-200 rounded-full mt-12 shadow-md" /></div>
                <div ref={secondRef} className="absolute inset-0 flex justify-center origin-center z-20"><div className="w-0.5 h-32 bg-teal-400 rounded-full mt-8 shadow-[0_0_8px_#14b8a6]" /></div>
              </div>

              <div className="text-teal-400/50 text-[10px] tracking-[0.4em] uppercase animate-pulse">
                ↓ Scroll Down to Explore Catalog
              </div>
            </div>

            {/* INTEGRATED LIBRARY SECTION */}
            <div className="w-full border-t border-teal-500/10 bg-gradient-to-b from-slate-950 via-slate-900/20 to-slate-950 py-20">
              <div className="text-center mb-16 px-4">
                <h2 className="text-2xl md:text-3xl font-extralight tracking-[0.4em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-teal-200">The Catalog</h2>
                <p className="text-[10px] tracking-[0.3em] text-cyan-400/70 uppercase mt-3">Click asset container to activate modal zoom</p>
              </div>

              {/* PRODUCT GRID */}
              <div className="w-full max-w-6xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {watches.map(watch => (
                    <div key={watch.id} className="group flex flex-col items-center text-center">
                      <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-teal-500/20 to-transparent group-hover:from-cyan-400/40 transition-all duration-500 shadow-xl mb-6">
                        <div className="w-72 h-80 rounded-2xl bg-slate-900/90 overflow-hidden flex flex-col items-center justify-center relative p-4">
                          <img 
                            src={watch.image} 
                            alt={watch.name} 
                            onClick={() => setSelectedWatch(watch)}
                            className="w-full h-56 object-cover rounded-xl border border-slate-800 group-hover:scale-105 transition-transform duration-700 cursor-zoom-in" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                          <button 
                            onClick={() => handleAcquireRedirect(watch)}
                            className="mt-4 text-teal-400 hover:text-cyan-300 text-[10px] tracking-widest uppercase font-mono bg-teal-950/50 px-4 py-1.5 rounded-full border border-teal-500/20 transition-all shadow-inner"
                          >
                            Acquire Piece →
                          </button>
                        </div>
                      </div>
                      <h3 className="text-lg font-light tracking-widest text-slate-200 mb-1">{watch.name}</h3>
                      <span className="text-cyan-400 font-mono text-sm tracking-wider mb-2">{watch.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. STORE PAGE */}
        {currentPage === 'store' && (
          <div className="w-full max-w-5xl mx-auto px-8 py-12">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-center mb-12 text-slate-400">Secure Order Despatch</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-slate-900/40 border border-teal-500/10 p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.03)]">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="space-y-6">
                <label className="block text-[10px] tracking-widest uppercase text-teal-400">Select Chronograph Blueprint</label>
                <div className="grid grid-cols-3 gap-3">
                  {watches.map(w => (
                    <button
                      key={w.id}
                      onClick={() => { setSelectedWatch(w); setOrderComplete(false); }}
                      className={`p-2 rounded-xl border text-left transition-all ${selectedWatch?.id === w.id ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_12px_rgba(34,211,238,0.2)]' : 'border-slate-800 bg-slate-950/40 opacity-60 hover:opacity-100'}`}
                    >
                      <img src={w.image} alt={w.name} className="w-full h-16 object-cover rounded-md mb-2" />
                      <div className="text-[10px] font-mono tracking-tighter truncate text-slate-300">{w.name}</div>
                    </button>
                  ))}
                </div>

                {selectedWatch ? (
                  <div className="pt-4 border-t border-slate-800">
                    <h3 className="text-xl font-light tracking-widest text-slate-100 mb-1">{selectedWatch.name}</h3>
                    <div className="text-teal-400 font-mono text-lg mb-3">{selectedWatch.price}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{selectedWatch.description}</p>
                  </div>
                ) : (
                  <div className="text-sm text-slate-500 italic pt-6">Select a watch architecture to populate metrics.</div>
                )}
              </div>

              <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-2xl relative">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-400/30 to-transparent" />
                <h4 className="text-xs tracking-widest uppercase text-slate-300 mb-6 font-mono">Allocation Manifest</h4>
                
                {orderComplete ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="text-3xl">🔮</div>
                    <h5 className="text-teal-400 text-sm tracking-widest uppercase">Order Confirmed</h5>
                    <p className="text-[11px] text-slate-400 max-w-xs mx-auto">Vault allocation successful. Secure shipping credentials routed to secure server configuration matrix.</p>
                    <button onClick={() => setOrderComplete(false)} className="mt-4 text-[10px] uppercase tracking-widest text-slate-500 hover:text-slate-300 underline">Place Another Order</button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); if(!selectedWatch) return alert('Select an asset package first.'); setOrderComplete(true); }} className="space-y-4">
                    <div>
                      <label className="block text-[9px] tracking-widest uppercase text-slate-500 mb-1.5">Destination Owner Name</label>
                      <input type="text" required className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50" placeholder="e.g. Identity Node" />
                    </div>
                    <div>
                      <label className="block text-[9px] tracking-widest uppercase text-slate-500 mb-1.5">Delivery Coordinates</label>
                      <input type="text" required className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50" placeholder="Global Logistics Drop Address" />
                    </div>
                    <div className="pt-4">
                      <button 
                        type="submit" 
                        disabled={!selectedWatch}
                        className={`w-full py-3 rounded-xl font-mono text-xs tracking-widest uppercase transition-all duration-300 ${selectedWatch ? 'bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(20,184,166,0.2)]' : 'bg-slate-900 text-slate-600 border border-slate-800/40 cursor-not-allowed'}`}
                      >
                        Authorize Secure Order
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3. CONTACT PAGE */}
        {currentPage === 'contact' && (
          <div className="w-full max-w-md mx-auto px-4 py-12">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-center mb-8 text-slate-400">Atelier Encrypted Inquiry</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert("Secure packet transmitted."); }} className="space-y-6 bg-slate-900/30 border border-teal-500/10 p-8 rounded-2xl backdrop-blur-xl">
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-slate-500 mb-2">User Credentials</label>
                <input type="text" required className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:border-teal-500/40" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-slate-500 mb-2">Routing Mailbox</label>
                <input type="email" required className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:border-teal-500/40" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-slate-500 mb-2">Data Packet Payload</label>
                <textarea rows="4" required className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:border-teal-500/40 resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-slate-900 to-slate-850 hover:from-teal-950 hover:to-slate-900 text-teal-400 font-light text-xs tracking-widest uppercase rounded-xl border border-teal-500/20 shadow-lg transition-all">
                Transmit Packets
              </button>
            </form>
          </div>
        )}

      </main>

      {/* LIGHTBOX MODAL TRIGGERED BY VIEWING IMAGE */}
      {selectedWatch && currentPage === 'home' && (
        <div 
          className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-4 transition-all duration-500"
          onClick={() => setSelectedWatch(null)}
        >
          <button className="absolute top-8 right-8 text-slate-400 hover:text-teal-400 text-xs tracking-[0.3em] uppercase transition-colors">
            ✕ Close View
          </button>
          
          <div className="relative rounded-full p-[1px] bg-gradient-to-b from-teal-400 to-transparent shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedWatch.image} 
              alt={selectedWatch.name} 
              className="w-80 h-80 object-cover rounded-full border border-slate-800 shadow-inner" 
            />
          </div>

          <div className="text-center mt-6 max-w-md px-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-extralight tracking-widest text-slate-100">{selectedWatch.name}</h3>
            <p className="text-teal-400 font-mono text-sm mt-1 mb-4">{selectedWatch.price}</p>
            <p className="text-xs text-slate-400 leading-relaxed tracking-wide mb-6">{selectedWatch.description}</p>
            <button 
              onClick={() => handleAcquireRedirect(selectedWatch)}
              className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-slate-950 font-bold text-xs tracking-widest uppercase rounded-xl transition-all"
            >
              Order This Piece Now
            </button>
          </div>
        </div>
      )}

      <footer className="w-full py-12 border-t border-slate-900 text-center text-[9px] tracking-[0.5em] text-slate-600 uppercase">
        © 2026 Timyx Quantum Atelier. Encryption Verified.
      </footer>
    </div>
  );
}