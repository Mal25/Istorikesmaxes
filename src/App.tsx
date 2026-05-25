/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Play, Info, Volume2, VolumeX, Shield, Crosshair, Skull, Map as MapIcon, ChevronRight } from 'lucide-react';
import { battles } from './data/battles';
import { Battle, Era } from './types';
import { GlassCard, PrimaryButton, OutlineButton, Badge } from './components/ui';
import { WorldMap } from './components/WorldMap';

export default function App() {
  const [activeBattleId, setActiveBattleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEra, setSelectedEra] = useState<Era | 'Όλες'>('Όλες');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeBattle = battles.find(b => b.id === activeBattleId);
  const eras: (Era | 'Όλες')[] = ['Όλες', 'Αρχαιότητα', 'Ρωμαϊκή', 'Μεσαίωνας', 'Βυζαντινή', 'Πυρίτιδα', 'Ναπολεόντειοι', 'Α\' Παγκόσμιος', 'Β\' Παγκόσμιος', 'Σύγχρονη'];

  const filteredBattles = battles.filter(battle => {
    const matchesEra = selectedEra === 'Όλες' || battle.era === selectedEra;
    const matchesSearch = battle.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          battle.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesEra && matchesSearch;
  });

  // Sort by year
  filteredBattles.sort((a, b) => a.year - b.year);

  const featuredBattle = battles.find(b => b.id === 'waterloo') || battles[0];

  return (
    <div className="min-h-screen bg-[#080808] overflow-x-hidden text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-gradient-to-b from-black/60 to-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-serif tracking-[0.2em] text-white/90 uppercase font-bold">
              Aeterna <span className="text-[#d4af37]">Αρχειο</span>
            </h1>
          </div>
          
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-white/40 hover:text-white transition-colors"
              title="Toggle Soundtrack (Mock)"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <div className="relative group hidden md:flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <Search className="w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="Αναζήτηση μαχών..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none text-xs w-48 focus:outline-none placeholder:text-white/20 text-white"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            src={featuredBattle.image} 
            alt={featuredBattle.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent cinematic-vignette" />
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_80%_20%,#3d0a0a_0%,transparent_60%)] opacity-40 mix-blend-screen" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-start mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-4 mb-4">
              <Badge variant="crimson">{featuredBattle.era}</Badge>
              <span className="text-[#d4af37] text-xs font-serif italic uppercase tracking-wider">{Math.abs(featuredBattle.year)}{featuredBattle.year < 0 ? ' BC' : ''} • {featuredBattle.location}</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-serif leading-none tracking-tight mb-6 italic text-white/90">
              {featuredBattle.name.toUpperCase().replace('ΜΑΧΗ ΤΟΥ ', 'ΜΑΧΗ ΤΟΥ \n').replace('ΜΑΧΗ ΤΩΝ ', 'ΜΑΧΗ ΤΩΝ \n').replace('ΑΛΩΣΗ ΤΗΣ ', 'ΑΛΩΣΗ ΤΗΣ \n')}
            </h2>
            <p className="text-white/70 leading-relaxed max-w-lg text-sm mb-8">
              {featuredBattle.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton onClick={() => setActiveBattleId(featuredBattle.id)} className="flex items-center gap-2">
                <Play className="w-4 h-4 fill-current" /> Εξερεύνηση
              </PrimaryButton>
              <OutlineButton onClick={() => {
                document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
              }} className="flex items-center gap-2">
                <MapIcon className="w-4 h-4" /> Προβολή Όλων
              </OutlineButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main id="explore" className="max-w-7xl mx-auto px-6 py-20 relative z-20">
        
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-12 gap-6">
          <div>
            <h3 className="text-xl font-serif tracking-[0.2em] text-white/90 uppercase font-bold mb-2">Χρονολογιο &amp; <span className="text-[#d4af37]">Χαρτης</span></h3>
            <p className="text-white/40 text-xs tracking-widest uppercase">Επιλέξτε εποχή για εξερεύνηση ιστορικών συγκρούσεων</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {eras.map(era => (
              <OutlineButton 
                key={era} 
                onClick={() => setSelectedEra(era)}
                active={selectedEra === era}
              >
                {era}
              </OutlineButton>
            ))}
          </div>
        </div>

        {/* Map View */}
        <div className="mb-20">
           <WorldMap battles={filteredBattles} onMarkerClick={setActiveBattleId} />
        </div>

        {/* Timeline Line */}
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-white/20 hidden md:block" />
          
          <div className="space-y-12">
            {filteredBattles.map((battle, index) => (
              <motion.div 
                key={battle.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-8 relative group"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center z-10 w-16 shrink-0 mt-6 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#d4af37] rounded-full border-2 border-black ring-4 ring-[#d4af37]/20 shadow-[0_0_15px_#d4af37] opacity-0 group-hover:opacity-100 transition-all pointer-events-none" />
                  <div className="w-2 h-2 bg-white/40 border-2 border-black rounded-full group-hover:opacity-0 transition-opacity" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-4 group-hover:text-[#d4af37] transition-colors">{Math.abs(battle.year)}{battle.year < 0 ? ' π.Χ.' : ' μ.Χ.'}</span>
                </div>
                
                <GlassCard className="flex-1 flex flex-col md:flex-row cursor-pointer hover:border-[#d4af37]/50 transition-colors" >
                  <div 
                    className="w-full md:w-2/5 h-48 md:h-auto overflow-hidden relative"
                    onClick={() => setActiveBattleId(battle.id)}
                  >
                    <img 
                      src={battle.image} 
                      alt={battle.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-800 hidden md:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-800 border-transparent md:hidden" />
                  </div>
                  
                  <div className="p-6 md:w-3/5 flex flex-col justify-center" onClick={() => setActiveBattleId(battle.id)}>
                    <div className="flex justify-between items-start mb-2">
                       <h4 className="text-2xl font-serif font-bold text-white group-hover:text-[#d4af37] transition-colors">{battle.name}</h4>
                       <Badge variant="crimson">{battle.era}</Badge>
                    </div>
                    <div className="flex items-center text-[10px] text-white/50 mb-4 tracking-widest uppercase gap-3">
                      <span>{battle.date}</span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span>{battle.location}</span>
                    </div>
                    <p className="text-white/70 text-sm line-clamp-2 md:line-clamp-3 mb-6">
                      {battle.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex -space-x-2">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full border border-black bg-black/60 text-xs text-white/70 font-serif" title={battle.sideA.name}>{battle.sideA.name.charAt(0)}</div>
                        <div className="flex items-center justify-center w-8 h-8 rounded-full border border-black bg-red-900/60 text-xs text-red-200 font-serif" title={battle.sideB.name}>{battle.sideB.name.charAt(0)}</div>
                      </div>
                      <span className="text-[#d4af37] text-xs flex items-center tracking-widest uppercase font-bold group-hover:opacity-80 transition-opacity">
                        ΑΝΑΓΝΩΣΗ ΑΡΧΕΙΟΥ <ChevronRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </div>
                </GlassCard>

              </motion.div>
            ))}
            
            {filteredBattles.length === 0 && (
              <div className="text-center py-20 text-gray-500 font-serif">
                <Crosshair className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Δεν βρέθηκαν μάχες με τα τρέχοντα κριτήρια.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-24 bg-black border-t border-white/10 flex items-center px-10 relative z-20">
        <div className="flex flex-col w-full">
          <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-3">
            <span>Aeterna &copy; {new Date().getFullYear()}</span>
            <span className="text-[#d4af37]">ΧΡΟΝΙΚΑ ΠΟΛΕΜΟΥ</span>
            <span>Η ΙΣΤΟΡΙΑ ΓΡΑΦΕΤΑΙ ΜΕ ΑΙΜΑ ΚΑΙ ΧΡΥΣΟ</span>
          </div>
        </div>
      </footer>

      {/* Cinematic Battle Modal */}
      <AnimatePresence>
        {activeBattle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setActiveBattleId(null)} />
            
            <motion.div 
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full h-full md:h-[90vh] md:max-w-6xl bg-[#080808] md:rounded-2xl overflow-y-auto overflow-x-hidden shadow-[0_0_50px_rgba(0,0,0,1)] border border-white/10"
            >
              {/* Header Image */}
              <div className="relative h-64 md:h-96 w-full shrink-0">
                <img src={activeBattle.image} alt={activeBattle.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent" />
                <button 
                  onClick={() => setActiveBattleId(null)}
                  className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 bg-black/50 backdrop-blur hover:bg-[#d4af37] hover:text-black rounded-full flex items-center justify-center transition-colors border border-white/20 z-10"
                >
                  X
                </button>
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 pr-6">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <Badge variant="crimson">{activeBattle.era}</Badge>
                    <span className="text-[#d4af37] text-xs font-serif italic uppercase tracking-wider">{Math.abs(activeBattle.year)}{activeBattle.year < 0 ? ' π.Χ.' : ' μ.Χ.'} • {activeBattle.location}</span>
                  </div>
                  <h2 className="text-4xl md:text-7xl font-serif leading-none tracking-tight italic text-white drop-shadow-lg">{activeBattle.name.toUpperCase()}</h2>
                </div>
              </div>

              {/* Content Grid */}
              <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-8">
                  <section>
                    <h3 className="text-[#d4af37] text-[10px] uppercase tracking-[0.3em] font-bold mb-4 border-b border-white/10 pb-2">Ιστορικο Πλαισιο</h3>
                    <p className="text-white/70 leading-relaxed text-sm">{activeBattle.description}</p>
                  </section>
                  
                  <section>
                    <h3 className="text-[#d4af37] text-[10px] uppercase tracking-[0.3em] font-bold mb-4 border-b border-white/10 pb-2">Τακτικη Εκτελεση</h3>
                    <p className="text-white/70 leading-relaxed text-sm">{activeBattle.strategy}</p>
                  </section>

                  <section className="bg-black/40 p-6 rounded-lg border border-white/5 backdrop-blur-lg">
                    <h3 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold mb-2 flex items-center gap-2">
                       <Crosshair className="w-4 h-4 text-red-500" /> Ιστορικος Αντικτυπος
                    </h3>
                    <p className="text-white/50 italic text-sm">{activeBattle.impact}</p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Νικητης</span>
                      <span className="text-[#d4af37] text-sm font-bold tracking-widest">{activeBattle.winner}</span>
                    </div>
                  </section>
                </div>

                {/* Forces Sidebar */}
                <div className="space-y-6">
                  <h3 className="text-[#d4af37] text-[10px] uppercase tracking-[0.3em] font-bold mb-4 border-b border-white/10 pb-2">Εμπλεκομενες Δυναμεις</h3>
                  
                  {/* Side A */}
                  <div className="bg-black/40 p-5 rounded-lg border border-white/5 relative overflow-hidden backdrop-blur-lg">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-full" />
                    <h4 className="text-white font-bold font-serif mb-4 flex items-center gap-2">
                       <Shield className="w-4 h-4 text-white/40" /> {activeBattle.sideA.name}
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-[#d4af37] block uppercase tracking-tighter text-[10px] opacity-60 mb-1">Διοικητης</span>
                        <span className="text-white/90 font-medium">{activeBattle.sideA.commander}</span>
                      </div>
                      <div>
                        <span className="text-[#d4af37] block uppercase tracking-tighter text-[10px] opacity-60 mb-1">Δυναμη</span>
                        <span className="text-white/90 font-mono text-xs">{activeBattle.sideA.strength}</span>
                      </div>
                      <div>
                        <span className="text-[#d4af37] block uppercase tracking-tighter text-[10px] opacity-60 mb-1">Απωλειες</span>
                        <span className="text-red-300 font-mono text-xs">{activeBattle.sideA.casualties}</span>
                      </div>
                    </div>
                  </div>

                  {/* VS */}
                  <div className="flex justify-center -my-2 relative z-10">
                    <div className="bg-[#080808] border border-white/10 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white/40 uppercase">VS</div>
                  </div>

                  {/* Side B */}
                  <div className="bg-black/40 p-5 rounded-lg border border-white/5 relative overflow-hidden backdrop-blur-lg">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-red-900/20 rounded-bl-full" />
                    <h4 className="text-white font-bold font-serif mb-4 flex items-center gap-2">
                       <Shield className="w-4 h-4 text-white/40" /> {activeBattle.sideB.name}
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-[#d4af37] block uppercase tracking-tighter text-[10px] opacity-60 mb-1">Διοικητης</span>
                        <span className="text-white/90 font-medium">{activeBattle.sideB.commander}</span>
                      </div>
                      <div>
                        <span className="text-[#d4af37] block uppercase tracking-tighter text-[10px] opacity-60 mb-1">Δυναμη</span>
                        <span className="text-white/90 font-mono text-xs">{activeBattle.sideB.strength}</span>
                      </div>
                      <div>
                        <span className="text-[#d4af37] block uppercase tracking-tighter text-[10px] opacity-60 mb-1">Απωλειες</span>
                        <span className="text-red-300 font-mono text-xs">{activeBattle.sideB.casualties}</span>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
