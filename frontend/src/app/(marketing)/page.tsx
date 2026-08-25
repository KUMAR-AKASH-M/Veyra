import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { mockMarkets } from '@/lib/mock-data';

export default function LandingPage() {
  const featuredMarket = mockMarkets[0];

  return (
    <div className="container mx-auto px-4 py-16 md:py-32 max-w-6xl relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight leading-tight">
            Predict what <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-400">happens next.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
            Veyra is a Solana-powered prediction market where your forecasting skill becomes your reputation.
          </p>
          <div className="flex items-center gap-4 pt-4">
            <Link href="/markets" className="inline-flex items-center justify-center rounded-md text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
              Explore Markets <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold">
              Connect Wallet
            </Button>
          </div>
        </div>
        
        {/* Hero Visualization - Mocking the MarketCard */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
          <div className="relative border border-border bg-card/60 backdrop-blur-xl rounded-2xl p-6 shadow-2xl">
             <div className="mb-4">
               <h3 className="font-heading font-semibold text-xl mb-1">{featuredMarket.title}</h3>
               <div className="text-sm text-muted-foreground flex items-center gap-2">
                 <span>${(featuredMarket.volume / 1000).toFixed(0)}K Volume</span>
                 <span>•</span>
                 <span>Ending Soon</span>
               </div>
             </div>
             
             <div className="space-y-3 mb-6">
               <div className="flex justify-between items-center text-sm font-medium">
                 <span className="text-primary font-bold">YES {featuredMarket.yesProbability}%</span>
               </div>
               <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                 <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${featuredMarket.yesProbability}%` }} />
               </div>
               <div className="flex justify-between items-center text-sm font-medium">
                 <span className="text-muted-foreground">NO {featuredMarket.noProbability}%</span>
               </div>
             </div>
             
             <div className="flex justify-between items-center pt-4 border-t border-border">
               <div className="flex items-center text-green-500 text-sm font-medium">
                 <TrendingUp className="w-4 h-4 mr-1" />
                 +{featuredMarket.movement}% today
               </div>
               <Link href="/markets" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none h-9 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                 Predict Now
               </Link>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
