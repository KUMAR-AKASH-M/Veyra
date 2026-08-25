export type User = {
  id: string;
  username: string;
  avatar: string;
  forecastScore: number;
  accuracy: number;
  totalPredictions: number;
  streak: number;
  profit: number;
};

export type MarketCategory = 'Crypto' | 'Sports' | 'Technology' | 'World' | 'Finance' | 'Culture';

export type HistoricalDataPoint = {
  time: string;
  value: number;
};

export type Market = {
  id: string;
  title: string;
  description: string;
  category: MarketCategory;
  status: 'active' | 'closed' | 'resolved';
  yesProbability: number;
  noProbability: number;
  volume: number;
  traders: number;
  closingTime: string;
  movement: number;
  history: HistoricalDataPoint[];
};

export type Position = {
  id: string;
  marketId: string;
  outcome: 'YES' | 'NO';
  amount: number;
  entryProbability: number;
  currentProbability: number;
  convictionScore: number;
};

export type Battle = {
  id: string;
  marketId: string;
  creatorId: string;
  opponentId: string;
  creatorOutcome: 'YES' | 'NO';
  opponentOutcome: 'YES' | 'NO';
  creatorStake: number;
  opponentStake: number;
  status: 'live' | 'upcoming' | 'completed';
  winnerId?: string;
  endTime: string;
};

export const mockCurrentUser: User = {
  id: "u1",
  username: "Akash",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Akash",
  forecastScore: 91.7,
  accuracy: 78.4,
  totalPredictions: 248,
  streak: 12,
  profit: 18.4,
};

export const mockMarkets: Market[] = [
  {
    id: "m1",
    title: "Will BTC reach $120K before September 1?",
    description: "Resolves to YES if Binance BTC/USDT price hits $120,000 at any point before Sept 1, 2026.",
    category: "Crypto",
    status: "active",
    yesProbability: 72,
    noProbability: 28,
    volume: 428921,
    traders: 3841,
    closingTime: new Date(Date.now() + 2 * 60 * 60 * 1000 + 14 * 60 * 1000).toISOString(),
    movement: 8.2,
    history: [
      { time: "2026-08-01", value: 45 },
      { time: "2026-08-05", value: 50 },
      { time: "2026-08-10", value: 62 },
      { time: "2026-08-15", value: 60 },
      { time: "2026-08-20", value: 68 },
      { time: "2026-08-24", value: 72 },
    ]
  },
  {
    id: "m2",
    title: "Will Apple announce a new AI product this quarter?",
    description: "Resolves to YES if Apple officially announces a dedicated AI hardware or major AI subscription service by end of Q3.",
    category: "Technology",
    status: "active",
    yesProbability: 45,
    noProbability: 55,
    volume: 152400,
    traders: 1205,
    closingTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    movement: -3.4,
    history: [
      { time: "2026-08-01", value: 60 },
      { time: "2026-08-10", value: 55 },
      { time: "2026-08-20", value: 48 },
      { time: "2026-08-24", value: 45 },
    ]
  },
  {
    id: "m3",
    title: "Will Solana flip Ethereum in market cap this year?",
    description: "Resolves to YES if SOL market cap exceeds ETH market cap at any point before Dec 31.",
    category: "Crypto",
    status: "active",
    yesProbability: 18,
    noProbability: 82,
    volume: 890000,
    traders: 8400,
    closingTime: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
    movement: 2.1,
    history: [
      { time: "2026-08-01", value: 12 },
      { time: "2026-08-15", value: 15 },
      { time: "2026-08-24", value: 18 },
    ]
  },
  {
    id: "m4",
    title: "Will the S&P 500 close above 6000 on Friday?",
    description: "Resolves to YES if SPX closes above 6000.00 this week.",
    category: "Finance",
    status: "active",
    yesProbability: 85,
    noProbability: 15,
    volume: 34500,
    traders: 432,
    closingTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    movement: 12.5,
    history: [
      { time: "2026-08-20", value: 65 },
      { time: "2026-08-22", value: 75 },
      { time: "2026-08-24", value: 85 },
    ]
  }
];

export const mockPositions: Position[] = [
  {
    id: "p1",
    marketId: "m1",
    outcome: "YES",
    amount: 0.50,
    entryProbability: 64,
    currentProbability: 72,
    convictionScore: 82,
  },
  {
    id: "p2",
    marketId: "m2",
    outcome: "NO",
    amount: 0.24,
    entryProbability: 40,
    currentProbability: 55,
    convictionScore: 65,
  }
];

export const mockUsers: User[] = [
  mockCurrentUser,
  {
    id: "u2",
    username: "Rohan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
    forecastScore: 89.4,
    accuracy: 72.1,
    totalPredictions: 198,
    streak: 3,
    profit: 12.1,
  },
  {
    id: "u3",
    username: "Nova",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nova",
    forecastScore: 94.2,
    accuracy: 82.5,
    totalPredictions: 412,
    streak: 18,
    profit: 45.8,
  }
];

export const mockBattles: Battle[] = [
  {
    id: "b1",
    marketId: "m1",
    creatorId: "u1",
    opponentId: "u2",
    creatorOutcome: "YES",
    opponentOutcome: "NO",
    creatorStake: 0.8,
    opponentStake: 0.6,
    status: "live",
    endTime: mockMarkets[0].closingTime,
  },
  {
    id: "b2",
    marketId: "m3",
    creatorId: "u3",
    opponentId: "u1",
    creatorOutcome: "YES",
    opponentOutcome: "NO",
    creatorStake: 1.5,
    opponentStake: 1.5,
    status: "live",
    endTime: mockMarkets[2].closingTime,
  }
];
