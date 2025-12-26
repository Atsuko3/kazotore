// components/common/AppShell.tsx

'use client';

import Header from './Header';

type Props = {
  children: React.ReactNode;
};

export default function AppShell({ children }: Props) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-12 mx-auto max-w-6xl px-6 py-6">{children}</main>
    </div>
  );
}
