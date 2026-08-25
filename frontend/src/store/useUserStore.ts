import { create } from 'zustand';

export interface Position {
  id: string;
  marketId: string;
  outcome: 'YES' | 'NO';
  amount: number;
  entryPrice: number;
  timestamp: string;
}

export interface Transaction {
  id: string;
  action: string;
  amount: number;
  timestamp: string;
  isPositive: boolean;
}

interface UserState {
  balance: number;
  positions: Position[];
  history: Transaction[];
  placeTrade: (marketId: string, outcome: 'YES' | 'NO', amount: number, entryPrice: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
  balance: 50.00, // mock initial balance so users can test immediately
  positions: [],
  history: [],
  
  placeTrade: (marketId, outcome, amount, entryPrice) => set((state) => {
    if (state.balance < amount) return state; // insufficient funds check
    
    const newPosition: Position = {
      id: `pos-${Math.random().toString(36).substring(2, 9)}`,
      marketId,
      outcome,
      amount,
      entryPrice,
      timestamp: new Date().toISOString(),
    };
    
    const newTx: Transaction = {
      id: `tx-${Math.random().toString(36).substring(2, 9)}`,
      action: 'Position Opened',
      amount,
      timestamp: new Date().toISOString(),
      isPositive: false,
    };
    
    return {
      balance: state.balance - amount,
      positions: [newPosition, ...state.positions],
      history: [newTx, ...state.history],
    };
  }),
}));
