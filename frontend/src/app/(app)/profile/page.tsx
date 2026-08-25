"use client";
import { mockCurrentUser } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Flame, Target, Zap, Trophy, TrendingUp, Wallet } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import { useWallet } from '@solana/wallet-adapter-react';

export default function ProfilePage() {
  const { publicKey, connected: isConnected } = useWallet();
  const walletAddress = publicKey?.toBase58();
  const user = mockCurrentUser;
  
  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center max-w-5xl mx-auto">
        <Wallet className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Wallet Not Connected</h2>
        <p className="text-muted-foreground">Connect your wallet to view your profile.</p>
      </div>
    );
  }

  const displayAddress = walletAddress ? `${walletAddress.substring(0, 4)}...${walletAddress.substring(walletAddress.length - 4)}` : user.username;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-card border border-border rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <img src={user.avatar} alt={user.username} className="w-32 h-32 rounded-full border-4 border-primary/20 bg-background relative z-10" />
        
        <div className="text-center md:text-left flex-1 relative z-10">
          <h1 className="text-4xl font-heading font-bold mb-2">{displayAddress}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
             <Badge className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20"><Flame className="w-3 h-3 mr-1"/> Hot Streak ({user.streak})</Badge>
             <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"><Target className="w-3 h-3 mr-1"/> Accurate</Badge>
             <Badge className="bg-purple-500/10 text-purple-500 hover:bg-purple-500/20"><Zap className="w-3 h-3 mr-1"/> Early Predictor</Badge>
             <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"><Trophy className="w-3 h-3 mr-1"/> Top 5%</Badge>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-background/50 rounded-xl p-4 border border-border">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Forecast Score</div>
              <div className="text-2xl font-black text-primary">{user.forecastScore.toFixed(1)}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Accuracy</div>
              <div className="text-2xl font-bold">{user.accuracy}%</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Predictions</div>
              <div className="text-2xl font-bold">{user.totalPredictions}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Total Profit</div>
              <div className="text-2xl font-bold text-green-500 flex items-center justify-center md:justify-start">
                 <TrendingUp className="w-4 h-4 mr-1" />
                 +{user.profit} SOL
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      <div>
        <h2 className="text-2xl font-heading font-semibold mb-4">Prediction History</h2>
        
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {[
                { title: "Will BTC reach $110K?", outcome: "YES", correct: true, pnl: "+1.2 SOL" },
                { title: "Will ETH cross $5K?", outcome: "NO", correct: true, pnl: "+0.8 SOL" },
                { title: "Will SOL hit $300?", outcome: "YES", correct: false, pnl: "-0.5 SOL" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    {item.correct ? (
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    ) : (
                      <XCircle className="w-8 h-8 text-red-500" />
                    )}
                    <div>
                      <div className="font-semibold">{item.title}</div>
                      <div className="text-sm text-muted-foreground">Predicted {item.outcome}</div>
                    </div>
                  </div>
                  <div className={`font-semibold ${item.correct ? 'text-green-500' : 'text-red-500'}`}>
                    {item.pnl}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
