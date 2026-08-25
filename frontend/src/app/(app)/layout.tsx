import { AppLayout } from '@/components/layout/AppLayout';
import { PageWrapper } from '@/components/layout/PageWrapper';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppLayout>
      <PageWrapper>{children}</PageWrapper>
    </AppLayout>
  );
}
