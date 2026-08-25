"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUp, Play, TrendingUp, Bitcoin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'sports' | 'crypto'>('sports');

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      
      {/* Top Bar with Tabs */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex bg-card rounded-full p-1 border border-border shadow-sm">
           <button 
             onClick={() => setActiveTab('sports')}
             className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'sports' ? 'bg-[#086637] text-white shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
           >
             🏅 Sports
           </button>
           <button 
             onClick={() => setActiveTab('crypto')}
             className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'crypto' ? 'bg-[#F7931A] text-white shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
           >
             ₿ Crypto
           </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'sports' ? (
          <motion.div 
            key="sports"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* SPORTS VIEW (Existing Code) */}
            {/* LEFT COLUMN */}
            <div className="col-span-1 md:col-span-3 space-y-6">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-primary text-primary-foreground rounded-3xl p-6 relative overflow-hidden shadow-sm">
                <h3 className="font-semibold text-primary-foreground/90">Stake a Winner</h3>
                <div className="text-3xl font-black mt-1">1,000,000</div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-90 border-4 border-yellow-300 flex items-center justify-center rotate-12 shadow-lg">
                   <div className="text-yellow-600 font-black text-4xl">V</div>
                </div>
              </motion.div>

              <Card className="rounded-3xl border-none shadow-sm overflow-hidden p-0 relative">
                <div className="absolute top-4 left-4 bg-yellow-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-black">1</div>
                <div className="p-6 text-center">
                  <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-3 shadow-inner overflow-hidden border-4 border-background">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Player" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Best Player</div>
                  <h2 className="text-xl font-black">Mettew Li</h2>
                  <div className="text-sm font-semibold text-muted-foreground mb-1">Pitcher (P)</div>
                  <div className="text-5xl font-black text-primary mb-6">12</div>
                  <div className="space-y-3">
                    {[
                      { rank: 2, name: 'Greg Vaughn', stats: [1.34, 400, 21.3], img: 'https://i.pravatar.cc/150?u=a042581f4e29026024e' },
                      { rank: 3, name: 'Yandi Diaz', stats: [1.34, 400, 21.3], img: 'https://i.pravatar.cc/150?u=a042581f4e29026024f' }
                    ].map((p, i) => (
                      <div key={i} className="flex items-center gap-3 bg-muted/50 p-2 rounded-2xl">
                         <div className="w-6 h-6 bg-background rounded-full flex items-center justify-center text-xs font-bold">{p.rank}</div>
                         <img src={p.img} className="w-10 h-10 rounded-full" alt={p.name} />
                         <div className="text-left flex-1">
                            <div className="font-bold text-sm leading-tight">{p.name}</div>
                            <div className="flex gap-2 text-[10px] text-muted-foreground font-semibold mt-1">
                              <span>{p.stats[0]}</span> <span>{p.stats[1]}</span> <span>{p.stats[2]}</span>
                            </div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-secondary">
                 <div className="p-6 flex flex-col h-full relative">
                    <div className="flex items-center justify-between mb-8 relative z-10">
                       <div className="font-bold flex items-center gap-2 text-secondary-foreground">
                          <div className="w-6 h-6 bg-black rounded flex items-center justify-center text-white text-xs font-black">MLB</div>
                          Major League Baseball
                       </div>
                       <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center cursor-pointer hover:bg-background/80">
                         <ArrowUp className="w-4 h-4 rotate-45" />
                       </div>
                    </div>
                    <div className="relative h-24 mb-4 flex justify-center items-end border-b border-black/10 pb-4">
                       <div className="absolute w-[200%] h-[200%] rounded-[100%] border-2 border-dashed border-black/20 bottom-0"></div>
                       <div className="absolute w-12 h-12 bg-white rounded-full shadow-md -left-2 bottom-2 flex items-center justify-center z-10 font-bold border-2 border-green-600">AO</div>
                       <div className="absolute w-12 h-12 bg-white rounded-full shadow-md -right-2 bottom-2 flex items-center justify-center z-10 font-bold border-2 border-red-600 text-red-600">WN</div>
                    </div>
                    <div className="text-center relative z-10">
                      <div className="text-sm font-semibold text-secondary-foreground/70 uppercase">Amount</div>
                      <div className="text-4xl font-black text-secondary-foreground">$1,225</div>
                    </div>
                 </div>
              </Card>
            </div>

            {/* MIDDLE COLUMN */}
            <div className="col-span-1 md:col-span-6 space-y-6">
              <Card className="rounded-3xl border-none shadow-sm p-6 flex flex-col items-center justify-center bg-card">
                <h3 className="font-bold text-lg mb-4">Game #32</h3>
                <div className="flex items-center gap-6 text-center">
                   {['Day', 'Hours', 'Min', 'Sec'].map((label, i, arr) => (
                     <div key={label} className="flex items-center">
                        <div>
                          <div className="text-xs text-muted-foreground font-semibold uppercase mb-1">{label}</div>
                          <div className="text-5xl md:text-6xl font-black font-mono tracking-tighter text-primary" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.05)' }}>
                            {['21', '99', '11', '21'][i]}
                          </div>
                        </div>
                        {i < arr.length - 1 && <div className="text-4xl font-black text-muted-foreground mx-3 mt-4">:</div>}
                     </div>
                   ))}
                </div>
                <div className="flex gap-2 mt-6">
                   <div className="w-2 h-2 rounded-full bg-primary"></div>
                   <div className="w-2 h-2 rounded-full bg-muted"></div>
                   <div className="w-2 h-2 rounded-full bg-muted"></div>
                </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm p-6 overflow-hidden bg-card">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">Game #32</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                       <img src="https://i.pravatar.cc/150?u=1" className="w-8 h-8 rounded-full border-2 border-background" alt="u1" />
                       <img src="https://i.pravatar.cc/150?u=2" className="w-8 h-8 rounded-full border-2 border-background" alt="u2" />
                    </div>
                    <div className="bg-red-500 text-white font-bold text-sm px-3 py-1 rounded-full">11:32</div>
                  </div>
                </div>
                <div className="relative w-full aspect-4/3 max-h-75 bg-[#4CAF50] rounded-tl-[100px] rounded-tr-3xl rounded-b-3xl border-8 border-white overflow-hidden shadow-inner mb-6">
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-[#E2A76F] rounded-t-full origin-bottom scale-y-75"></div>
                   <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>
                   <div className="absolute bottom-[40%] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>
                   <div className="absolute bottom-[20%] left-[20%] w-4 h-4 bg-white rotate-45"></div>
                   <div className="absolute bottom-[20%] right-[20%] w-4 h-4 bg-white rotate-45"></div>
                   <div className="absolute bottom-[10%] left-[45%] w-6 h-6 rounded-full border-2 border-white overflow-hidden"><img src="https://i.pravatar.cc/150?u=3" /></div>
                   <div className="absolute bottom-[25%] left-[55%] w-6 h-6 rounded-full border-2 border-white overflow-hidden"><img src="https://i.pravatar.cc/150?u=4" /></div>
                   <div className="absolute bottom-[50%] left-[30%] w-6 h-6 rounded-full border-2 border-white overflow-hidden"><img src="https://i.pravatar.cc/150?u=5" /></div>
                </div>
                <div className="flex items-center justify-center gap-6 mb-4 text-xs font-bold text-muted-foreground">
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Red Best</div>
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-foreground"></div> Good States</div>
                </div>
                <div className="relative h-12 flex items-end justify-between px-2">
                   {Array.from({length: 40}).map((_, i) => (
                     <div key={i} className={`w-1 rounded-t-sm ${i % 7 === 0 ? 'h-full bg-red-400' : i % 5 === 0 ? 'h-3/4 bg-green-400' : 'h-1/2 bg-muted'}`}></div>
                   ))}
                   <div className="absolute bottom-0 inset-x-0 border-b-2 border-muted" style={{ zIndex: 0 }}></div>
                </div>
                <div className="flex justify-between text-xs font-bold mt-2 px-2 text-muted-foreground">
                   <span>24'</span>
                   <span className="text-yellow-500 flex items-center gap-1"><div className="w-3 h-3 bg-yellow-500 rounded-sm"></div> 35'</span>
                   <span>Throw back</span>
                   <span className="text-green-500 flex items-center gap-1"><div className="w-3 h-3 border-2 border-green-500 rounded-full"></div> 43'</span>
                </div>
              </Card>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-span-1 md:col-span-3 space-y-6">
              <Card className="rounded-3xl border-none shadow-sm p-6 bg-card text-center relative overflow-hidden">
                 <div className="text-xs font-bold text-muted-foreground uppercase mb-4">2nd Period</div>
                 <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center border-2 border-green-600 text-green-700 font-bold">AO</div>
                    <div className="text-4xl font-black mx-2">33 - 11</div>
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center border-2 border-red-600 text-red-700 font-bold text-sm">WN</div>
                 </div>
                 <div className="flex justify-between text-xs font-bold mt-4 text-muted-foreground">
                   <span className="w-16">Athletic Oakland</span>
                   <span className="bg-muted px-2 py-1 rounded-full text-[10px]">VS</span>
                   <span className="w-16">Washington Nationals</span>
                 </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm p-6 bg-[#FCB338] text-black">
                 <div className="space-y-4">
                   {[
                     { team: 'AO', teamColor: 'bg-green-600', val: 2.4, active: true },
                     { team: 'P', teamColor: 'bg-black', val: 400, active: false },
                     { team: 'C', teamColor: 'bg-blue-600', val: 1.2, active: true },
                   ].map((odd, i) => (
                     <div key={i} className="flex items-center justify-between bg-black/5 rounded-2xl p-2 pl-4">
                        <div className="flex items-center gap-3">
                           <div className={`w-3 h-3 flex items-center justify-center ${odd.active ? '' : 'opacity-50'}`}>
                             {odd.active ? '★' : '☆'}
                           </div>
                           <div className={`w-8 h-8 rounded-full ${odd.teamColor} text-white flex items-center justify-center font-bold text-xs shadow-sm`}>{odd.team}</div>
                           <span className="font-black">X</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center cursor-pointer hover:bg-black/10">
                              <ArrowUp className="w-4 h-4 text-black" />
                           </div>
                           <div className="bg-white px-3 py-1.5 rounded-xl font-bold min-w-12 text-center shadow-sm">
                             {odd.val}
                           </div>
                        </div>
                     </div>
                   ))}
                 </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm bg-card p-6 pb-2">
                 <div className="flex justify-between items-center mb-4">
                   <h3 className="font-bold text-lg">Match Videos</h3>
                   <div className="bg-muted px-3 py-1 rounded-full text-xs font-bold">141'</div>
                 </div>
                 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide text-xs font-semibold mb-4">
                   <span className="bg-foreground text-background px-3 py-1.5 rounded-full whitespace-nowrap">Highlights</span>
                   <span className="text-muted-foreground px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-muted cursor-pointer">Training</span>
                 </div>
                 <div className="relative rounded-2xl overflow-hidden aspect-4/3 group cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Video thumbnail" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                       <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg pl-1">
                          <Play className="w-5 h-5 text-black" />
                       </div>
                    </div>
                 </div>
              </Card>
            </div>
          </motion.div>

        ) : (
          
          /* CRYPTO VIEW */
          <motion.div 
            key="crypto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* LEFT COLUMN */}
            <div className="col-span-1 md:col-span-3 space-y-6">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-[#F7931A] rounded-3xl p-6 text-white relative overflow-hidden shadow-sm">
                <h3 className="font-semibold text-white/90">Long Bitcoin</h3>
                <div className="text-3xl font-black mt-1">$100k EOY</div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/20 rounded-full flex items-center justify-center shadow-lg">
                   <Bitcoin className="w-16 h-16 text-white" />
                </div>
              </motion.div>

              <Card className="rounded-3xl border-none shadow-sm overflow-hidden p-0 relative">
                <div className="absolute top-4 left-4 bg-yellow-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-black">1</div>
                <div className="p-6 text-center">
                  <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-3 shadow-inner overflow-hidden border-4 border-background">
                     <img src="https://i.pravatar.cc/150?u=c1" alt="Trader" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Top Trader</div>
                  <h2 className="text-xl font-black">Whale.sol</h2>
                  <div className="text-sm font-semibold text-muted-foreground mb-1">Win Rate: 92%</div>
                  <div className="text-4xl font-black text-[#F7931A] mb-6">+420%</div>
                  <div className="space-y-3">
                    {[
                      { rank: 2, name: 'DegenApe', stats: ['88%', '1.2k', '+210%'], img: 'https://i.pravatar.cc/150?u=c2' },
                      { rank: 3, name: 'Satoshi', stats: ['99%', '4k', '+800%'], img: 'https://i.pravatar.cc/150?u=c3' }
                    ].map((p, i) => (
                      <div key={i} className="flex items-center gap-3 bg-muted/50 p-2 rounded-2xl">
                         <div className="w-6 h-6 bg-background rounded-full flex items-center justify-center text-xs font-bold">{p.rank}</div>
                         <img src={p.img} className="w-10 h-10 rounded-full" alt={p.name} />
                         <div className="text-left flex-1">
                            <div className="font-bold text-sm leading-tight">{p.name}</div>
                            <div className="flex justify-between text-[10px] text-muted-foreground font-semibold mt-1">
                              <span>{p.stats[0]}</span> <span className="text-green-500">{p.stats[2]}</span>
                            </div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-zinc-900 text-white">
                 <div className="p-6 flex flex-col h-full relative">
                    <div className="flex items-center justify-between mb-8 relative z-10">
                       <div className="font-bold flex items-center gap-2">
                          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-xs font-black">SOL</div>
                          Solana ETF
                       </div>
                       <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20">
                         <TrendingUp className="w-4 h-4" />
                       </div>
                    </div>
                    
                    <div className="text-center relative z-10 mt-auto pt-10">
                      <div className="text-sm font-semibold text-white/70 uppercase mb-1">Probability</div>
                      <div className="text-5xl font-black text-primary">68%</div>
                      <div className="text-xs text-green-400 mt-2 font-bold">+12% this week</div>
                    </div>
                 </div>
              </Card>
            </div>

            {/* MIDDLE COLUMN */}
            <div className="col-span-1 md:col-span-6 space-y-6">
              <Card className="rounded-3xl border-none shadow-sm p-6 flex flex-col items-center justify-center bg-card">
                <h3 className="font-bold text-lg mb-4">Ethereum Upgrade</h3>
                <div className="flex items-center gap-6 text-center">
                   {['Day', 'Hours', 'Min', 'Sec'].map((label, i, arr) => (
                     <div key={label} className="flex items-center">
                        <div>
                          <div className="text-xs text-muted-foreground font-semibold uppercase mb-1">{label}</div>
                          <div className="text-5xl md:text-6xl font-black font-mono tracking-tighter text-[#F7931A]" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.05)' }}>
                            {['05', '14', '22', '09'][i]}
                          </div>
                        </div>
                        {i < arr.length - 1 && <div className="text-4xl font-black text-muted-foreground mx-3 mt-4">:</div>}
                     </div>
                   ))}
                </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm p-6 overflow-hidden bg-card">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Bitcoin className="text-[#F7931A]" /> BTC / USD
                  </h3>
                  <div className="bg-green-100 text-green-700 font-bold text-sm px-3 py-1 rounded-full border border-green-200">Live</div>
                </div>

                {/* Candlestick Mockup */}
                <div className="relative w-full h-75 bg-zinc-950 rounded-2xl border-4 border-muted overflow-hidden shadow-inner mb-4 flex items-end p-4 gap-2">
                   {/* Background Grid */}
                   <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-10">
                     {Array.from({length: 24}).map((_, i) => <div key={i} className="border border-white"></div>)}
                   </div>
                   
                   {/* Candles */}
                   {Array.from({length: 20}).map((_, i) => {
                      const isUp = Math.random() > 0.4;
                      const height = 20 + Math.random() * 60;
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center justify-end relative" style={{ height: `${height}%` }}>
                          <div className={`w-0.5 h-full absolute ${isUp ? 'bg-green-500' : 'bg-red-500'} top-[-10%] bottom-[-10%]`}></div>
                          <div className={`w-full max-w-3 min-h-1 ${isUp ? 'bg-green-500' : 'bg-red-500'} z-10 rounded-sm`}></div>
                        </div>
                      )
                   })}
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-muted-foreground px-2">
                   <div className="flex items-center gap-4">
                     <span className="text-green-500 flex items-center gap-1">High: 68.2k</span>
                     <span className="text-red-500 flex items-center gap-1">Low: 64.1k</span>
                   </div>
                   <span>Volume: 2.4B</span>
                </div>
              </Card>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-span-1 md:col-span-3 space-y-6">
              
              <Card className="rounded-3xl border-none shadow-sm p-6 bg-card text-center relative overflow-hidden">
                 <div className="text-xs font-bold text-muted-foreground uppercase mb-4">Market Sentiment</div>
                 <div className="flex justify-between items-end mb-4">
                    <div className="text-left">
                       <div className="text-3xl font-black text-green-600">72%</div>
                       <div className="text-xs font-bold text-muted-foreground uppercase">Bullish</div>
                    </div>
                    <div className="text-right">
                       <div className="text-xl font-black text-red-500">28%</div>
                       <div className="text-xs font-bold text-muted-foreground uppercase">Bearish</div>
                    </div>
                 </div>
                 {/* Progress Bar */}
                 <div className="h-4 w-full bg-red-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-green-500" style={{ width: '72%' }}></div>
                    <div className="h-full bg-red-500" style={{ width: '28%' }}></div>
                 </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm p-6 bg-primary text-primary-foreground">
                 <div className="text-sm font-bold mb-4 flex items-center justify-between">
                    Trending Contracts
                 </div>
                 <div className="space-y-4">
                   {[
                     { asset: 'BTC > 70k', val: '0.65', active: true },
                     { asset: 'ETH > 4k', val: '0.32', active: false },
                     { asset: 'SOL > 200', val: '0.88', active: true },
                   ].map((odd, i) => (
                     <div key={i} className="flex items-center justify-between bg-black/20 rounded-2xl p-2 pl-4">
                        <div className="flex items-center gap-3">
                           <div className={`w-2 h-2 rounded-full ${odd.active ? 'bg-primary animate-pulse' : 'bg-white/50'}`}></div>
                           <span className="font-black text-sm">{odd.asset}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="bg-background text-primary px-3 py-1.5 rounded-xl font-bold min-w-12 text-center shadow-sm">
                             {odd.val}
                           </div>
                        </div>
                     </div>
                   ))}
                 </div>
              </Card>

              <Card className="rounded-3xl border-none shadow-sm bg-card p-6 pb-2">
                 <div className="flex justify-between items-center mb-4">
                   <h3 className="font-bold text-lg">Crypto News</h3>
                   <div className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div> Live
                   </div>
                 </div>
                 <div className="relative rounded-2xl overflow-hidden aspect-4/3 group cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="News thumbnail" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                       <h4 className="text-white font-bold text-sm leading-tight">SEC Approves New Options Trading</h4>
                       <p className="text-white/70 text-xs mt-1">2 mins ago</p>
                    </div>
                 </div>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
