"use client";
import { Button } from '@/components/ui/button';
import { Bell, Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import Link from 'next/link';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

export function Topbar() {
  const { connected } = useWallet();

  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex-1 max-w-md hidden md:flex items-center relative">
        <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search markets, users, or events..." className="pl-9 bg-card border-none" />
      </div>
      
      <div className="flex-1 md:hidden">
        <span className="font-heading font-black text-xl tracking-tight text-primary">Veyra</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggle />
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative flex md:hidden">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border border-background"></span>
        </Button>
        
        {connected && (
          <Link href="/profile" className="flex md:hidden">
            <Button variant="outline" size="icon" className="border-primary/20 bg-primary/5 hover:bg-primary/10">
              <User className="w-5 h-5 text-primary" />
            </Button>
          </Link>
        )}
        
        <div className="[&_.wallet-adapter-button-trigger]:bg-primary [&_.wallet-adapter-button-trigger]:hover:bg-primary/90 [&_.wallet-adapter-button-trigger]:h-10 [&_.wallet-adapter-button-trigger]:font-semibold [&_.wallet-adapter-button-trigger]:shadow-md [&_.wallet-adapter-button-trigger]:shadow-primary/20 [&_.wallet-adapter-button-trigger]:rounded-md">
          <WalletMultiButton />
        </div>
      </div>
    </header>
  );
}
