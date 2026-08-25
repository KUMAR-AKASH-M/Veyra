"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BarChart2, Swords, Trophy, Briefcase, User, Bell, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Markets', href: '/markets', icon: BarChart2 },
  { name: 'Battles', href: '/battles', icon: Swords },
  { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
  { name: 'Portfolio', href: '/portfolio', icon: Briefcase },
  { name: 'Profile', href: '/profile', icon: User },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-24 border-r border-border bg-card shrink-0 h-full items-center py-6 shadow-sm z-20">
      
      {/* Top Logo */}
      <Link href="/" className="mb-6 group">
        <div className="w-12 h-12 bg-[#086637] dark:bg-primary rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105 border-4 border-background">
          <span className="font-heading font-black text-2xl tracking-tighter italic">V</span>
        </div>
      </Link>
      
      {/* Profile Picture */}
      <Link href="/profile" className="mb-10">
        <div className="w-10 h-10 rounded-full border-2 border-border overflow-hidden cursor-pointer hover:border-primary transition-colors bg-muted">
           <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </Link>

      {/* Navigation Icons */}
      <nav className="flex-1 flex flex-col items-center gap-6">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              title={item.name}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                isActive 
                  ? "bg-[#086637]/10 dark:bg-primary/20 text-[#086637] dark:text-primary shadow-inner" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
            </Link>
          );
        })}
      </nav>

      {/* Bottom Icons */}
      <div className="flex flex-col items-center gap-6 mt-auto">
        <div className="relative cursor-pointer text-muted-foreground hover:text-foreground transition-colors w-12 h-12 flex items-center justify-center rounded-full hover:bg-muted">
          <Bell className="w-5 h-5" />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-card"></span>
        </div>
        <div className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors w-12 h-12 flex items-center justify-center rounded-full hover:bg-muted">
          <Settings className="w-5 h-5" />
        </div>
      </div>
    </aside>
  );
}
