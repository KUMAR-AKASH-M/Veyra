"use client";
import { mockUsers } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Medal, Flame } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';

export default function LeaderboardPage() {
  const sortedUsers = [...mockUsers].sort((a, b) => b.forecastScore - a.forecastScore);

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl font-heading font-bold mb-2">Top Forecasters</h1>
        <p className="text-muted-foreground">Where skill becomes reputation. Ranked by Forecast Score and Accuracy.</p>
      </div>

      <div className="flex justify-center mb-8">
        <Tabs defaultValue="overall" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-4 bg-card">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="alltime">All Time</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          <div className="col-span-1">Rank</div>
          <div className="col-span-4">User</div>
          <div className="col-span-2 text-right">Score</div>
          <div className="col-span-2 text-right">Accuracy</div>
          <div className="col-span-2 text-right">Profit</div>
          <div className="col-span-1 text-right">Streak</div>
        </div>

        {sortedUsers.map((user, index) => {
          let rankIcon: React.ReactNode = <span className="font-bold text-muted-foreground">#{index + 1}</span>;
          if (index === 0) rankIcon = <Medal className="w-6 h-6 text-yellow-500" />;
          if (index === 1) rankIcon = <Medal className="w-6 h-6 text-gray-400" />;
          if (index === 2) rankIcon = <Medal className="w-6 h-6 text-amber-700" />;

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <Card className={`transition-transform hover:scale-[1.01] ${index === 0 ? 'border-primary/50 shadow-lg shadow-primary/10 bg-primary/5' : 'bg-card/50'}`}>
                <CardContent className="p-4">
                  <div className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-1 flex justify-center w-full md:w-auto text-center">{rankIcon}</div>
                    <div className="md:col-span-4 flex items-center justify-center md:justify-start gap-3 w-full">
                      <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full bg-background" />
                      <span className="font-bold text-base">@{user.username}</span>
                    </div>
                    
                    <div className="flex justify-between w-full md:hidden text-sm">
                      <span className="text-muted-foreground">Score</span>
                      <span className="font-black text-primary">{user.forecastScore.toFixed(1)}</span>
                    </div>
                    <div className="hidden md:block col-span-2 text-right font-black text-lg text-primary">{user.forecastScore.toFixed(1)}</div>
                    
                    <div className="flex justify-between w-full md:hidden text-sm">
                      <span className="text-muted-foreground">Accuracy</span>
                      <span className="font-semibold">{user.accuracy}%</span>
                    </div>
                    <div className="hidden md:block col-span-2 text-right font-semibold">{user.accuracy}%</div>
                    
                    <div className="flex justify-between w-full md:hidden text-sm">
                      <span className="text-muted-foreground">Profit</span>
                      <span className="font-semibold text-green-500">+{user.profit} SOL</span>
                    </div>
                    <div className="hidden md:block col-span-2 text-right font-semibold text-green-500">+{user.profit} SOL</div>
                    
                    <div className="flex justify-between w-full md:hidden text-sm">
                      <span className="text-muted-foreground">Streak</span>
                      <div className="flex items-center text-orange-500 font-bold">
                        {user.streak > 5 && <Flame className="w-4 h-4 mr-1" />}
                        {user.streak}
                      </div>
                    </div>
                    <div className="hidden md:flex col-span-1 justify-end items-center text-orange-500 font-bold text-right">
                      <span className="flex items-center justify-end">
                        {user.streak > 5 && <Flame className="w-4 h-4 mr-1" />}
                        {user.streak}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
