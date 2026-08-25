import { create } from 'zustand';
import { mockMarkets, Market } from '@/lib/mock-data';

interface MarketState {
  markets: Market[];
  updateMarketVolume: (marketId: string, amount: number) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  markets: mockMarkets,
  updateMarketVolume: (marketId, amount) => set((state) => ({
    markets: state.markets.map(market => 
      market.id === marketId 
        ? { ...market, volume: market.volume + amount, traders: market.traders + 1 } 
        : market
    )
  })),
}));
