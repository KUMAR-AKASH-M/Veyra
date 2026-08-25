"use client";
import { mockBattles, mockUsers, mockMarkets } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Swords, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function BattlesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-heading font-bold">Prediction Battles</h1>
          <p className="text-muted-foreground">Compete directly against other forecasters.</p>
        </div>
        <Button 
          className="bg-primary hover:bg-primary/90 font-semibold shadow-md shadow-primary/20"
          onClick={() => toast.info('Battle Creation', { description: 'Creating custom battles will be available in the mainnet release.' })}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Battle
        </Button>
      </div>

      <Tabs defaultValue="live" className="w-full">
        <TabsList className="bg-card border border-border p-1">
          <TabsTrigger value="live">LIVE BATTLES</TabsTrigger>
          <TabsTrigger value="upcoming">UPCOMING</TabsTrigger>
          <TabsTrigger value="my-battles">MY BATTLES</TabsTrigger>
          <TabsTrigger value="completed">COMPLETED</TabsTrigger>
        </TabsList>
        
        <TabsContent value="live" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockBattles.map((battle, index) => {
              const market = mockMarkets.find(m => m.id === battle.marketId);
              const p1 = mockUsers.find(u => u.id === battle.creatorId);
              const p2 = mockUsers.find(u => u.id === battle.opponentId);
              
              if (!market || !p1 || !p2) return null;

              return (
                <motion.div 
                  key={battle.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="relative overflow-hidden border-primary/30 shadow-lg shadow-primary/5 hover:border-primary/50 transition-colors">
                    <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-primary via-blue-400 to-primary"></div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center text-primary font-bold text-sm tracking-widest">
                          <Swords className="w-4 h-4 mr-2" /> PREDICTION BATTLE
                        </div>
                        <div className="px-3 py-1 bg-red-500/10 text-red-500 text-xs font-bold rounded animate-pulse">
                          LIVE
                        </div>
                      </div>
                      
                      <h3 className="font-heading font-semibold text-lg text-center mb-8">{market.title}</h3>
                      
                      <div className="flex items-center justify-between">
                        {/* Player 1 */}
                        <div className="flex flex-col items-center w-1/3">
                          <img src={p1.avatar} alt={p1.username} className="w-16 h-16 rounded-full border-2 border-primary mb-2 bg-card" />
                          <div className="font-bold text-lg">{p1.username.toUpperCase()}</div>
                          <div className="text-sm font-semibold text-primary">{battle.creatorOutcome}</div>
                          <div className="text-muted-foreground text-sm mt-1">{battle.creatorStake} SOL</div>
                        </div>
                        
                        {/* VS */}
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <div className="text-2xl font-black italic text-muted-foreground mb-2">VS</div>
                          <div className="text-xs text-muted-foreground">Est. Reward</div>
                          <div className="font-bold text-green-500">{battle.creatorStake + battle.opponentStake} SOL</div>
                        </div>
                        
                        {/* Player 2 */}
                        <div className="flex flex-col items-center w-1/3">
                          <img src={p2.avatar} alt={p2.username} className="w-16 h-16 rounded-full border-2 border-secondary mb-2 bg-card" />
                          <div className="font-bold text-lg">{p2.username.toUpperCase()}</div>
                          <div className="text-sm font-semibold text-secondary-foreground">{battle.opponentOutcome}</div>
                          <div className="text-muted-foreground text-sm mt-1">{battle.opponentStake} SOL</div>
                        </div>
                      </div>
                      
                      <div className="mt-8 pt-4 border-t border-border flex justify-between items-center">
                        <div className="text-sm text-muted-foreground">Ends in 2h 14m</div>
                        <Button variant="outline" size="sm" className="font-semibold">View Battle</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
