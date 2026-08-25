import Link from 'next/link';
import { TrendingUp, TrendingDown, Clock, Users } from 'lucide-react';
import { Market } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';

export function MarketCard({ market }: { market: Market }) {
  const isPositive = market.movement >= 0;

  return (
    <Link href={`/market/${market.id}`}>
      <Card className="hover:border-primary/50 transition-colors h-full flex flex-col bg-card/50 backdrop-blur-sm shadow-md hover:shadow-primary/5">
        <CardContent className="p-5 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-3 gap-2">
            <Badge variant="outline" className="text-xs font-normal border-primary/20 text-primary bg-primary/5">
              {market.category}
            </Badge>
            <div className="flex items-center text-xs text-muted-foreground whitespace-nowrap">
              <Clock className="w-3 h-3 mr-1" />
              {formatDistanceToNow(new Date(market.closingTime), { addSuffix: true })}
            </div>
          </div>
          
          <h3 className="font-heading font-semibold text-base mb-4 line-clamp-2 leading-snug flex-1">
            {market.title}
          </h3>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-center text-sm font-medium">
              <span className="text-primary font-bold">YES {market.yesProbability}%</span>
              <span className="text-muted-foreground">NO {market.noProbability}%</span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500" 
                style={{ width: `${market.yesProbability}%` }} 
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
            <div className="text-xs text-muted-foreground flex flex-col">
              <span className="font-semibold text-foreground">${(market.volume / 1000).toFixed(0)}K</span>
              <span>Volume</span>
            </div>
            
            <div className="text-xs text-muted-foreground flex flex-col items-center">
              <div className="flex items-center font-semibold text-foreground">
                <Users className="w-3 h-3 mr-1" />
                {market.traders}
              </div>
              <span>Traders</span>
            </div>

            <div className={`text-xs flex flex-col items-end ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              <div className="flex items-center font-semibold">
                {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {Math.abs(market.movement)}%
              </div>
              <span className="text-muted-foreground">24h</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
