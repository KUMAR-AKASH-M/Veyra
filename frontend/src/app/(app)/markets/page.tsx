"use client";
import { useState } from 'react';
import { MarketCard } from '@/components/markets/MarketCard';
import { mockMarkets, MarketCategory } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const categories: ('All' | MarketCategory)[] = ['All', 'Crypto', 'Sports', 'Technology', 'World', 'Finance', 'Culture'];

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMarkets = mockMarkets.filter(market => {
    const matchesCategory = activeCategory === 'All' || market.category === activeCategory;
    const matchesSearch = market.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold">Markets</h1>
          <p className="text-muted-foreground">Discover and predict on live events.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search markets..." 
            className="pl-9 bg-card"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-4">
        <Tabs defaultValue="All" className="w-full md:w-auto overflow-x-auto" onValueChange={setActiveCategory}>
          <TabsList className="bg-transparent h-auto p-0 flex gap-2">
            {categories.map(cat => (
              <TabsTrigger 
                key={cat} 
                value={cat}
                className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-none rounded-full px-4 py-2 bg-card text-muted-foreground border border-border hover:border-primary/50 transition-colors"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Button variant="outline" className="shrink-0 gap-2">
          <Filter className="w-4 h-4" />
          Sort by: Trending
        </Button>
      </div>

      {filteredMarkets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredMarkets.map(market => (
            <MarketCard key={market.id} market={market} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-card/30 rounded-xl border border-border border-dashed">
          <p className="text-muted-foreground">No markets found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
