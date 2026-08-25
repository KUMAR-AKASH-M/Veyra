import { AlertCircle } from 'lucide-react';

export function DemoBanner() {
  return (
    <div className="bg-primary/10 text-primary border-b border-primary/20 px-4 py-2 flex items-center justify-center text-xs md:text-sm font-medium shrink-0">
      <AlertCircle className="w-4 h-4 mr-2" />
      DEMO MODE: You're using simulated SOL. No real funds are being used.
    </div>
  );
}
