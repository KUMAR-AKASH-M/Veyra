"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUp, Play, TrendingUp, Bitcoin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'sports' | 'crypto'>('sports');

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-10">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground bg-card px-4 py-2 rounded-full shadow-sm border border-border">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Live Markets
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* MAIN CONTENT AREA */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8">
          
          {/* === CRYPTO SECTION === */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#F7931A]/20 flex items-center justify-center">
                <Bitcoin className="w-5 h-5 text-[#F7931A]" />
              </div>
              <h2 className="text-xl font-bold">Crypto Markets</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              
              {/* BTC Chart Card (Spans 2 cols on XL) */}
              <Card className="rounded-3xl border-none shadow-sm p-6 overflow-hidden bg-card xl:col-span-2 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Bitcoin className="text-[#F7931A]" /> BTC / USD
                  </h3>
                  <div className="bg-green-100 text-green-700 font-bold text-sm px-3 py-1 rounded-full border border-green-200">Live</div>
                </div>

                {/* Candlestick Mockup */}
                <div className="relative w-full flex-1 min-h-[200px] bg-zinc-950 rounded-2xl border-4 border-muted overflow-hidden shadow-inner mb-4 flex items-end p-4 gap-2">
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
                          <div className={`w-full max-w-3 min-h-[4px] ${isUp ? 'bg-green-500' : 'bg-red-500'} z-10 rounded-sm shadow-sm`}></div>
                        </div>
                      )
                   })}
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-muted-foreground px-2 mt-auto">
                   <div className="flex items-center gap-4">
                     <span className="text-green-500 flex items-center gap-1">High: 68.2k</span>
                     <span className="text-red-500 flex items-center gap-1">Low: 64.1k</span>
                   </div>
                   <span>Volume: 2.4B</span>
                </div>
              </Card>

              {/* Top Trader Card */}
              <Card className="rounded-3xl border-none shadow-sm overflow-hidden p-0 relative bg-card">
                <div className="absolute top-4 left-4 bg-yellow-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-black">1</div>
                <div className="p-6 text-center">
                  <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full mb-3 shadow-inner overflow-hidden border-4 border-background">
                     <img src="https://i.pravatar.cc/150?u=c1" alt="Trader" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Top Trader</div>
                  <h2 className="text-xl font-black">Whale.sol</h2>
                  <div className="text-sm font-semibold text-muted-foreground mb-1">Win Rate: 92%</div>
                  <div className="text-3xl font-black text-[#F7931A] mb-4">+420%</div>
                  
                  <div className="space-y-2">
                    {[
                      { rank: 2, name: 'DegenApe', stats: ['88%', '+210%'], img: 'https://i.pravatar.cc/150?u=c2' },
                      { rank: 3, name: 'Satoshi', stats: ['99%', '+800%'], img: 'https://i.pravatar.cc/150?u=c3' }
                    ].map((p, i) => (
                      <div key={i} className="flex items-center gap-3 bg-muted/50 p-2 rounded-2xl">
                         <div className="w-6 h-6 bg-background rounded-full flex items-center justify-center text-xs font-bold">{p.rank}</div>
                         <img src={p.img} className="w-8 h-8 rounded-full" alt={p.name} />
                         <div className="text-left flex-1">
                            <div className="font-bold text-sm leading-tight">{p.name}</div>
                         </div>
                         <div className="text-[11px] font-black text-green-500 pr-2">{p.stats[1]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

            </div>
          </section>


          {/* === SPORTS SECTION === */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <span className="text-xl">🏅</span>
              </div>
              <h2 className="text-xl font-bold">Sports Markets</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              
              {/* Baseball Field Card (Spans 2 cols on XL) */}
              <Card className="rounded-3xl border-none shadow-sm p-6 overflow-hidden bg-card xl:col-span-2">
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
                
                <div className="relative w-full aspect-[2/1] max-h-60 bg-[#4CAF50] rounded-tl-[80px] rounded-tr-3xl rounded-b-3xl border-8 border-white dark:border-zinc-800 overflow-hidden shadow-inner mb-6">
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[120%] bg-[#E2A76F] rounded-t-full origin-bottom scale-y-50 translate-y-1/4"></div>
                   <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 shadow-sm"></div>
                   <div className="absolute bottom-[35%] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 shadow-sm"></div>
                   <div className="absolute bottom-[20%] left-[25%] w-4 h-4 bg-white rotate-45 shadow-sm"></div>
                   <div className="absolute bottom-[20%] right-[25%] w-4 h-4 bg-white rotate-45 shadow-sm"></div>
                   
                   {/* Players on field */}
                   <div className="absolute bottom-[10%] left-[45%] w-6 h-6 rounded-full border-2 border-white overflow-hidden shadow-md"><img src="https://i.pravatar.cc/150?u=3" /></div>
                   <div className="absolute bottom-[25%] left-[55%] w-6 h-6 rounded-full border-2 border-white overflow-hidden shadow-md"><img src="https://i.pravatar.cc/150?u=4" /></div>
                   <div className="absolute bottom-[50%] left-[30%] w-6 h-6 rounded-full border-2 border-white overflow-hidden shadow-md"><img src="https://i.pravatar.cc/150?u=5" /></div>
                </div>

                <div className="flex items-center justify-center gap-6 mb-4 text-xs font-bold text-muted-foreground">
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Red Best</div>
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-foreground dark:bg-white"></div> Good States</div>
                </div>
              </Card>

              {/* Best Player Card */}
              <Card className="rounded-3xl border-none shadow-sm overflow-hidden p-0 relative bg-card">
                <div className="absolute top-4 left-4 bg-yellow-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-black">1</div>
                <div className="p-6 text-center">
                  <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full mb-3 shadow-inner overflow-hidden border-4 border-background">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Player" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Best Player</div>
                  <h2 className="text-xl font-black">Mettew Li</h2>
                  <div className="text-sm font-semibold text-muted-foreground mb-1">Pitcher (P)</div>
                  <div className="text-4xl font-black text-primary mb-4">12</div>
                  
                  <div className="space-y-2">
                    {[
                      { rank: 2, name: 'Greg Vaughn', stats: [1.34, 400], img: 'https://i.pravatar.cc/150?u=a042581f4e29026024e' },
                      { rank: 3, name: 'Yandi Diaz', stats: [1.34, 400], img: 'https://i.pravatar.cc/150?u=a042581f4e29026024f' }
                    ].map((p, i) => (
                      <div key={i} className="flex items-center gap-3 bg-muted/50 p-2 rounded-2xl">
                         <div className="w-6 h-6 bg-background rounded-full flex items-center justify-center text-xs font-bold">{p.rank}</div>
                         <img src={p.img} className="w-8 h-8 rounded-full" alt={p.name} />
                         <div className="text-left flex-1">
                            <div className="font-bold text-sm leading-tight">{p.name}</div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

            </div>
          </section>
        </div>


        {/* RIGHT SIDE PANEL */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-6 lg:sticky lg:top-6">
          
          <h2 className="text-xl font-bold mb-2">Action Slip</h2>

          {/* Crypto Prediction CTA */}
          <motion.div whileHover={{ scale: 1.02 }} className="bg-[#F7931A] rounded-3xl p-6 text-white relative overflow-hidden shadow-md cursor-pointer">
            <h3 className="font-semibold text-white/90">Long Bitcoin</h3>
            <div className="text-3xl font-black mt-1">$100k EOY</div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/20 rounded-full flex items-center justify-center shadow-lg">
               <Bitcoin className="w-16 h-16 text-white" />
            </div>
          </motion.div>

          {/* Trending Crypto Contracts */}
          <Card className="rounded-3xl border-none shadow-md bg-primary text-primary-foreground p-5">
             <div className="text-sm font-bold mb-4 flex items-center justify-between">
                Trending Contracts
             </div>
             <div className="space-y-3">
               {[
                 { asset: 'BTC > 70k', val: '0.65', active: true },
                 { asset: 'ETH > 4k', val: '0.32', active: false },
                 { asset: 'SOL > 200', val: '0.88', active: true },
               ].map((odd, i) => (
                 <div key={i} className="flex items-center justify-between bg-black/20 rounded-2xl p-2 pl-4 cursor-pointer hover:bg-black/30 transition-colors">
                    <div className="flex items-center gap-3">
                       <div className={`w-2 h-2 rounded-full ${odd.active ? 'bg-white animate-pulse' : 'bg-white/30'}`}></div>
                       <span className="font-bold text-sm">{odd.asset}</span>
                    </div>
                    <div className="bg-background text-primary px-3 py-1.5 rounded-xl font-black text-sm min-w-12 text-center shadow-sm">
                      {odd.val}
                    </div>
                 </div>
               ))}
             </div>
          </Card>

          {/* Sports Odds Card */}
          <Card className="rounded-3xl border-none shadow-md p-5 bg-[#FCB338] text-black">
             <div className="text-sm font-bold mb-3">MLB: Athletic Oakland vs Nationals</div>
             <div className="space-y-3">
               {[
                 { team: 'AO', teamColor: 'bg-green-600', val: 2.4, active: true },
                 { team: 'P', teamColor: 'bg-zinc-800', val: 400, active: false },
                 { team: 'C', teamColor: 'bg-blue-600', val: 1.2, active: true },
               ].map((odd, i) => (
                 <div key={i} className="flex items-center justify-between bg-black/5 rounded-2xl p-2 pl-4 cursor-pointer hover:bg-black/10 transition-colors">
                    <div className="flex items-center gap-3">
                       <div className={`w-3 h-3 flex items-center justify-center ${odd.active ? '' : 'opacity-50'}`}>
                         {odd.active ? '★' : '☆'}
                       </div>
                       <div className={`w-8 h-8 rounded-full ${odd.teamColor} text-white flex items-center justify-center font-bold text-xs shadow-sm`}>{odd.team}</div>
                       <span className="font-black text-sm">X</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center hover:bg-black/10">
                          <ArrowUp className="w-4 h-4 text-black" />
                       </div>
                       <div className="bg-white px-3 py-1.5 rounded-xl font-black text-sm min-w-12 text-center shadow-sm">
                         {odd.val}
                       </div>
                    </div>
                 </div>
               ))}
             </div>
          </Card>

          {/* Unified Feed (News & Videos) */}
          <Card className="rounded-3xl border-none shadow-sm bg-card p-5 pb-2">
             <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-md">Latest Updates</h3>
               <div className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-red-600 dark:bg-red-400 rounded-full animate-pulse"></div> Live
               </div>
             </div>
             
             {/* Feed Item 1: News */}
             <div className="relative rounded-2xl overflow-hidden aspect-video group cursor-pointer mb-3">
                <img src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="News thumbnail" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                   <div className="text-[10px] font-bold bg-primary text-primary-foreground w-fit px-2 py-0.5 rounded-sm mb-1">CRYPTO</div>
                   <h4 className="text-white font-bold text-sm leading-tight drop-shadow-md">SEC Approves New Options Trading</h4>
                </div>
             </div>
             
             {/* Feed Item 2: Video */}
             <div className="relative rounded-2xl overflow-hidden aspect-video group cursor-pointer mb-2">
                <img src="https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Video thumbnail" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                   <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg pl-1">
                      <Play className="w-4 h-4 text-black" />
                   </div>
                </div>
                <div className="absolute bottom-2 left-2 text-[10px] font-bold bg-blue-500 text-white w-fit px-2 py-0.5 rounded-sm">SPORTS</div>
             </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
