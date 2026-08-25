import { Topbar } from '@/components/layout/Topbar';
import { DemoBanner } from '@/components/layout/DemoBanner';
import { BottomNav } from '@/components/layout/BottomNav';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DemoBanner />
      <Topbar />
      <main className="flex-1 relative">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-10"></div>
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
