import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { Topbar } from './Topbar';
import { DemoBanner } from './DemoBanner';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <DemoBanner />
        <Topbar />
        <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
          <div className="container mx-auto px-4 md:px-8 py-6 md:py-8 max-w-7xl">
            {children}
          </div>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
