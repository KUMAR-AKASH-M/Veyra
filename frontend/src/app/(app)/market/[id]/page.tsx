"use client";
import { useParams } from 'next/navigation';
import { useMarketStore } from '@/store/useMarketStore';
import { useUserStore } from '@/store/useUserStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { LightweightChart } from '@/components/charts/LightweightChart';
import { ArrowLeft, Clock, Users, Activity, Trophy } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useState } from 'react';
import { toast } from 'sonner';
import { useWallet } from '@solana/wallet-adapter-react';

export default function MarketDetail() {
  const params = useParams();
  const id = params.id as string;
  const { markets, updateMarketVolume } = useMarketStore();
  const { balance, placeTrade, positions } = useUserStore();
  const { connected: isConnected } = useWallet();
  
  const market = markets.find(m => m.id === id);

  const [tradeOutcome, setTradeOutcome] = useState<'YES' | 'NO'>('YES');
  const [tradeAmount, setTradeAmount] = useState<string>('0.50');

  if (!market) {
    return <div className="p-8 text-center text-muted-foreground">Market not found</div>;
  }

  const hasPosition = positions.some(p => p.marketId === market.id);
  const position = positions.find(p => p.marketId === market.id);

  const handleTrade = () => {
    if (!isConnected) {
      toast.error('Wallet not connected', { description: 'Please connect your wallet first.' });
      return;
    }
    const amount = parseFloat(tradeAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Invalid amount', { description: 'Please enter a valid amount.' });
      return;
    }
    if (amount > balance) {
      toast.error('Insufficient funds', { description: 'You do not have enough SOL.' });
      return;
    }

    const price = tradeOutcome === 'YES' ? market.yesProbability : market.noProbability;
    placeTrade(market.id, tradeOutcome, amount, price);
    updateMarketVolume(market.id, amount * 1000); // mock volume increase
    
    toast.success('Trade Executed', { 
      description: `Successfully predicted ${tradeOutcome} with ${amount} SOL.` 
    });
    
    setTradeAmount('');
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Main Content */}
      <div className="flex-1 space-y-6">
        <div>
          <Link href="/markets" className="text-muted-foreground hover:text-foreground text-sm flex items-center mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Markets
          </Link>
          
          <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5">{market.category}</Badge>
          
          <h1 className="text-3xl font-heading font-bold mb-2">{market.title}</h1>
          <p className="text-muted-foreground">{market.description}</p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-4 py-4 border-y border-border">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Volume</div>
              <div className="font-semibold">${(market.volume).toLocaleString()}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Traders</div>
              <div className="font-semibold">{market.traders.toLocaleString()}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Closing In</div>
              <div className="font-semibold">2h 14m</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-0 pt-6">
            <div className="px-6 pb-2 flex justify-between items-end">
              <div>
                <div className="text-sm font-medium text-muted-foreground mb-1">YES Probability</div>
                <div className="text-4xl font-bold text-primary">{market.yesProbability}%</div>
              </div>
              <div className="flex gap-2">
                {['24H', '7D', 'ALL'].map(range => (
                  <Button key={range} variant="outline" size="sm" className="h-7 text-xs">{range}</Button>
                ))}
              </div>
            </div>
            <div className="h-75 w-full">
               <LightweightChart data={market.history} />
            </div>
          </CardContent>
        </Card>

        {/* Market Activity */}
        <div>
          <h3 className="font-heading font-semibold text-lg mb-4">Why is it moving?</h3>
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center text-green-500 font-semibold mb-2">
                ↑ YES +{market.movement}%
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start"><span className="text-primary mr-2">•</span> $84K liquidity entered YES</li>
                <li className="flex items-start"><span className="text-primary mr-2">•</span> Large wallet activity increased</li>
                <li className="flex items-start"><span className="text-primary mr-2">•</span> 1,248 new positions opened</li>
              </ul>
              <div className="pt-2 mt-2 border-t border-border/50 text-xs text-muted-foreground">
                Confidence: <strong className="text-primary">HIGH</strong>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Trading Panel */}
      <div className="w-full lg:w-80 space-y-6">
        <Card className="sticky top-24 border-primary/20 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-md">
          <CardContent className="p-6">
            <h3 className="font-heading font-semibold mb-4">Your Position</h3>
            
            <div className="grid grid-cols-2 gap-2 mb-6">
              <Button 
                variant="outline" 
                className={`${tradeOutcome === 'YES' ? 'bg-primary/20 text-primary border-primary' : ''}`}
                onClick={() => setTradeOutcome('YES')}
              >
                YES {market.yesProbability}%
              </Button>
              <Button 
                variant="outline" 
                className={`${tradeOutcome === 'NO' ? 'bg-secondary text-secondary-foreground border-secondary' : 'hover:bg-secondary'}`}
                onClick={() => setTradeOutcome('NO')}
              >
                NO {market.noProbability}%
              </Button>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount</span>
                <span>Balance: {isConnected ? balance.toFixed(2) : '0.00'} SOL</span>
              </div>
              <div className="flex items-center border border-border rounded-md bg-background px-3 py-2 focus-within:border-primary">
                <input 
                  type="number" 
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent border-none outline-none w-full text-lg" 
                />
                <span className="text-muted-foreground font-semibold">SOL</span>
              </div>
            </div>

            <div className="space-y-3 mb-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Est. Payout</span>
                <span className="font-semibold text-green-500">
                  {tradeAmount && !isNaN(parseFloat(tradeAmount)) 
                    ? ((parseFloat(tradeAmount) / (tradeOutcome === 'YES' ? market.yesProbability : market.noProbability)) * 100).toFixed(2)
                    : '0.00'} SOL
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fees (1%)</span>
                <span>
                  {tradeAmount && !isNaN(parseFloat(tradeAmount)) 
                    ? (parseFloat(tradeAmount) * 0.01).toFixed(3)
                    : '0.000'} SOL
                </span>
              </div>
            </div>

            <Button 
              className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 shadow-md shadow-primary/20"
              onClick={handleTrade}
            >
              Confirm Trade
            </Button>
          </CardContent>
        </Card>

        {/* Conviction Score Mockup */}
        {hasPosition && (
          <Card className="bg-linear-to-br from-card to-card/50 border border-border overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Trophy className="w-24 h-24" />
            </div>
            <CardContent className="p-6 relative z-10">
               <div className="text-xs text-muted-foreground font-semibold tracking-wider uppercase mb-1">Your Conviction</div>
               <div className="flex items-end gap-3 mb-4">
                 <span className="text-4xl font-black text-primary">82</span>
                 <span className="text-sm font-bold text-green-500 mb-1">STRONG</span>
               </div>
               
               <Progress value={82} className="h-2 mb-6" />
               
               <div className="space-y-2 text-sm">
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Entry</span>
                   <span className="font-semibold">{position?.entryPrice}%</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Current</span>
                   <span className="font-semibold text-green-500">{tradeOutcome === 'YES' ? market.yesProbability : market.noProbability}%</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Accuracy</span>
                   <span className="font-semibold text-primary">78%</span>
                 </div>
               </div>
               
               <div className="mt-4 pt-4 border-t border-border/50 text-xs text-muted-foreground leading-relaxed">
                 Your prediction is performing above market entry. Holding increases conviction.
               </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
