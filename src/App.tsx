/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  History, 
  User, 
  Plus, 
  CheckCircle2, 
  X, 
  Trophy, 
  ChevronRight,
  TrendingUp,
  CreditCard,
  Bell,
  Info
} from 'lucide-react';
import { BondService, MOCK_DRAWS, PRIZE_TIERS } from './services/bondService';
import { UserBond, MatchResult } from './types';

// --- Components ---

const BottomNav = ({ active, onChange }: { active: string, onChange: (v: string) => void }) => {
  const items = [
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'bonds', icon: CreditCard, label: 'My Bonds' },
    { id: 'results', icon: History, label: 'Results' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 pb-safe-bottom z-50">
      <div className="flex justify-around items-center h-16">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
              active === item.id ? 'text-green-600' : 'text-neutral-500'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const Header = ({ title, showBack, onBack }: { title: string, showBack?: boolean, onBack?: () => void }) => (
  <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-neutral-100 safe-top z-40">
    <div className="h-14 flex items-center px-4 justify-between">
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={onBack} className="p-2 -ml-2">
            <X className="w-5 h-5" />
          </button>
        )}
        <h1 className="font-bold text-lg">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-2 text-neutral-500">
          <Bell className="w-5 h-5" />
        </button>
      </div>
    </div>
  </header>
);

const SearchScreen = ({ onSearch }: { onSearch: (val: string) => void }) => {
  const [query, setQuery] = useState('');

  return (
    <div className="p-4 pt-16 space-y-6">
      <section className="mt-4">
        <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 text-white shadow-lg shadow-green-100">
          <h2 className="text-xl font-bold mb-1">Check Your Luck</h2>
          <p className="text-green-50 opacity-80 text-sm mb-6">Enter your 7-digit prize bond number to check results.</p>
          
          <div className="relative">
            <input
              type="number"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 0123456"
              className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-4 pr-12 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 text-2xl font-mono tracking-widest"
              maxLength={7}
            />
            <button
              onClick={() => query.length === 7 && onSearch(query)}
              disabled={query.length !== 7}
              className="absolute right-2 top-2 bottom-2 aspect-square bg-white rounded-lg flex items-center justify-center text-green-600 disabled:opacity-50 disabled:scale-90 transition-all"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600" />
            Last Draw #115
          </h3>
          <button className="text-xs text-green-600 font-semibold uppercase tracking-wider">View All</button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {PRIZE_TIERS.slice(0, 4).map((prize) => (
            <div key={prize.tier} className="bg-white border border-neutral-100 p-4 rounded-xl">
              <span className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">{prize.label}</span>
              <span className="text-lg font-bold">৳{prize.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </section>
      
      <section className="bg-neutral-100/50 rounded-2xl p-4 border border-dashed border-neutral-200">
        <div className="flex items-start gap-4">
          <div className="bg-white p-2 rounded-lg shadow-sm">
            <Info className="w-5 h-5 text-neutral-400" />
          </div>
          <div>
            <h4 className="font-bold text-sm">How it works</h4>
            <p className="text-xs text-neutral-500 leading-relaxed mt-1">
              Prize bonds are checked against the last 2 years of draws (8 draws in total). Matching any series for your number wins a prize!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

const MyBondsScreen = ({ bonds, onAdd, onDelete }: { bonds: UserBond[], onAdd: () => void, onDelete: (id: string) => void }) => {
  return (
    <div className="p-4 pt-16 space-y-6">
      <div className="flex items-center justify-between mt-4">
        <div>
          <h2 className="text-2xl font-bold">My Bonds</h2>
          <p className="text-sm text-neutral-400">{bonds.length} bonds registered</p>
        </div>
        <button 
          onClick={onAdd}
          className="bg-green-600 text-white p-3 rounded-full shadow-lg shadow-green-200 active:scale-95 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-3">
        {bonds.map((bond) => (
          <div key={bond.id} className="bg-white border border-neutral-100 p-4 rounded-2xl flex items-center justify-between shadow-sm group relative overflow-hidden">
             <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 opacity-20 group-hover:opacity-100 transition-opacity" />
             <div>
               <div className="flex items-center gap-2 mb-1">
                 <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">{bond.series}</span>
                 <h3 className="text-xl font-mono font-bold tracking-tight">{bond.number}</h3>
               </div>
               {bond.label && <p className="text-xs text-neutral-400">{bond.label}</p>}
             </div>
             <button 
               onClick={() => onDelete(bond.id)}
               className="p-2 text-neutral-300 hover:text-red-500 transition-colors"
             >
               <X className="w-5 h-5" />
             </button>
          </div>
        ))}
        {bonds.length === 0 && (
          <div className="text-center py-20 opacity-40">
            <CreditCard className="w-12 h-12 mx-auto mb-4" />
            <p>No bonds added yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState('search');
  const [bonds, setBonds] = useState<UserBond[]>([]);
  const [searchResult, setSearchResult] = useState<{ number: string, results: MatchResult[] } | null>(null);
  
  // Load bonds
  useEffect(() => {
    setBonds(BondService.getBonds());
  }, []);

  const handleSearch = (number: string) => {
    const bond: UserBond = { id: 'temp', number, series: 'Any' };
    const results = BondService.checkBond(bond);
    setSearchResult({ number, results });
  };

  const handleAddBond = (number: string, series: string, label?: string) => {
    const newBond: UserBond = {
      id: Math.random().toString(36).substr(2, 9),
      number,
      series,
      label
    };
    const updated = [...bonds, newBond];
    setBonds(updated);
    BondService.saveBonds(updated);
  };

  const handleDeleteBond = (id: string) => {
    const updated = bonds.filter(b => b.id !== id);
    setBonds(updated);
    BondService.saveBonds(updated);
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-20 max-w-md mx-auto relative shadow-2xl bg-white min-h-screen overflow-hidden">
      <Header 
        title={view === 'search' ? 'Prizebond BD' : view === 'bonds' ? 'Wallet' : view === 'results' ? 'History' : 'Profile'} 
      />

      <main>
        <AnimatePresence mode="wait">
          {view === 'search' && !searchResult && (
            <motion.div
              key="search"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <SearchScreen onSearch={handleSearch} />
            </motion.div>
          )}

          {view === 'bonds' && (
            <motion.div
              key="bonds"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <MyBondsScreen 
                bonds={bonds} 
                onDelete={handleDeleteBond}
                onAdd={() => {
                  const num = prompt('Enter 7 digit bond number:');
                  if (num && num.length === 7) {
                    const ser = prompt('Enter Series (e.g. Ka):') || 'Any';
                    const lbl = prompt('Enter Label (optional):') || '';
                    handleAddBond(num, ser, lbl);
                  }
                }}
              />
            </motion.div>
          )}

          {view === 'results' && (
             <motion.div
              key="results"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-4 pt-16"
            >
               <h2 className="text-2xl font-bold mt-4 mb-6">Recent Draws</h2>
               <div className="space-y-4">
                 {MOCK_DRAWS.map(draw => (
                   <div key={draw.drawNumber} className="bg-white border border-neutral-100 p-5 rounded-2xl shadow-sm">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Draw #{draw.drawNumber}</p>
                          <h3 className="text-lg font-bold">{new Date(draw.drawDate).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h3>
                        </div>
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Official</span>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between text-sm">
                           <span className="text-neutral-500">Total Winners</span>
                           <span className="font-bold">46 per series</span>
                         </div>
                         <div className="flex justify-between text-sm">
                           <span className="text-neutral-500">1st Prize</span>
                           <span className="text-emerald-600 font-bold">৳600,000</span>
                         </div>
                      </div>
                      <button className="w-full mt-6 py-3 border border-neutral-100 rounded-xl text-sm font-bold text-neutral-600 flex items-center justify-center gap-2 hover:bg-neutral-50 transition-colors">
                        View Winners List <ChevronRight className="w-4 h-4" />
                      </button>
                   </div>
                 ))}
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal for Search Result */}
        <AnimatePresence>
          {searchResult && (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/40 backdrop-blur-sm"
            >
              <div className="w-full bg-white rounded-t-[32px] sm:rounded-[32px] p-8 pb-12 sm:pb-8 shadow-2xl relative overflow-hidden">
                <button 
                  onClick={() => setSearchResult(null)}
                  className="absolute right-6 top-6 p-2 bg-neutral-100 rounded-full text-neutral-400"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="text-center mb-8">
                  <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    searchResult.results.length > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {searchResult.results.length > 0 ? <Trophy className="w-10 h-10" /> : <Info className="w-10 h-10" />}
                  </div>
                  <h2 className="text-3xl font-mono font-bold tracking-widest">{searchResult.number}</h2>
                  <p className="text-neutral-400 mt-2 font-medium">Checking last 20 quarterly draws (5 Years)...</p>
                </div>

                <div className="space-y-4">
                  {searchResult.results.length > 0 ? (
                    searchResult.results.map((res, i) => (
                      <div key={i} className="bg-green-50 border border-green-100 p-5 rounded-2xl flex items-center justify-between">
                        <div>
                          <p className="text-green-600 text-xs font-bold uppercase tracking-wider mb-1">{res.prize.label}</p>
                          <p className="text-xl font-bold">৳{res.prize.amount.toLocaleString()}</p>
                        </div>
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-neutral-500 text-lg">Better luck next time!</p>
                      <p className="text-neutral-400 text-sm mt-1">This number hasn't won any prizes recently.</p>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => setSearchResult(null)}
                  className="w-full mt-10 bg-neutral-900 text-white py-4 rounded-2xl font-bold active:scale-[0.98] transition-all"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav active={view} onChange={setView} />
    </div>
  );
}
