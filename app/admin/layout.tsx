import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin | CV Manager',
  description: 'Private CV management area.',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-background text-foreground">{children}</div>;
}
