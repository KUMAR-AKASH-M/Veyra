"use client";
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useUserStore } from '@/store/useUserStore';
import { useMarketStore } from '@/store/useMarketStore';
import { useWallet } from '@solana/wallet-adapter-react';

export default function PortfolioPage() {
  const { balance, positions, history } = useUserStore();
  const { markets } = useMarketStore();
  const { connected: isConnected } = useWallet();

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center max-w-6xl mx-auto">
        <Wallet className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Wallet Not Connected</h2>
        <p className="text-muted-foreground">Connect your wallet to view your portfolio.</p>
      </div>
    );
  }

  const activeCapital = positions.reduce((acc, pos) => acc + pos.amount, 0);
  const totalValue = balance + activeCapital;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Portfolio</h1>
        <p className="text-muted-foreground">Manage your assets and track performance.</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-primary/5 border-primary/20 shadow-lg shadow-primary/5">
          <CardContent className="p-6">
            <div className="text-sm font-medium text-muted-foreground flex items-center mb-2">
              <Wallet className="w-4 h-4 mr-2" />
              TOTAL VALUE
            </div>
            <div className="text-4xl font-black mb-1">{totalValue.toFixed(2)} SOL</div>
            <div className="text-sm text-muted-foreground mb-4">≈ ${(totalValue * 145.2).toFixed(2)}</div>
            <div className="flex items-center text-green-500 text-sm font-semibold bg-green-500/10 w-fit px-2 py-1 rounded">
              <TrendingUp className="w-4 h-4 mr-1" />
              Active
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 flex flex-col justify-center h-full">
            <div className="text-sm font-medium text-muted-foreground mb-2">Available Balance</div>
            <div className="text-3xl font-bold mb-1">{balance.toFixed(2)} SOL</div>
            <div className="text-sm text-muted-foreground">Ready to predict</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex flex-col justify-center h-full">
            <div className="text-sm font-medium text-muted-foreground mb-2 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-orange-500" /> At Risk
            </div>
            <div className="text-3xl font-bold mb-1">{activeCapital.toFixed(2)} SOL</div>
            <div className="text-sm text-muted-foreground">Locked in active positions</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="w-full mt-8">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="active">Active Positions</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6">
          <Card>
            <CardContent className="p-0">
              {positions.length > 0 ? (
                <div className="divide-y divide-border">
                  {positions.map(pos => {
                    const market = markets.find(m => m.id === pos.marketId);
                    return (
                      <div key={pos.id} className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-muted/30">
                        <div>
                          <div className="text-sm font-semibold text-primary mb-1">PREDICTED {pos.outcome}</div>
                          <div className="font-bold">{market?.title || 'Unknown Market'}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{pos.amount} SOL</div>
                          <div className="text-sm text-muted-foreground">Entry: {pos.entryPrice}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <p>You have no active positions.</p>
                  <p className="text-sm mt-2">Go to Markets to start predicting.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="pending" className="mt-6">
           <Card>
             <CardContent className="p-8 text-center text-muted-foreground">
               No pending settlements.
             </CardContent>
           </Card>
        </TabsContent>
        
        <TabsContent value="history" className="mt-6">
          <Card>
             <CardContent className="p-0">
               {history.length > 0 ? (
                 <div className="divide-y divide-border">
                   {history.map(tx => {
                     const Icon = tx.isPositive ? ArrowDownRight : ArrowUpRight;
                     const color = tx.isPositive ? "text-green-500" : "text-muted-foreground";
                     return (
                       <div key={tx.id} className="flex justify-between items-center p-4">
                         <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                             <Icon className={`w-5 h-5 ${color}`} />
                           </div>
                           <div>
                             <div className="font-semibold">{tx.action}</div>
                             <div className="text-xs text-muted-foreground">{new Date(tx.timestamp).toLocaleString()}</div>
                           </div>
                         </div>
                         <div className={`font-bold ${color}`}>
                           {tx.isPositive ? '+' : '-'}{tx.amount.toFixed(2)} SOL
                         </div>
                       </div>
                     );
                   })}
                 </div>
               ) : (
                 <div className="p-8 text-center text-muted-foreground">No transaction history.</div>
               )}
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
