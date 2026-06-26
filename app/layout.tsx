import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jeeta4K Universe - Creator Platform',
  description: 'The universe where creators stream, make music, connect, and earn. No suppression. No censorship. Your voice. Your platform.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="app-shell">
        {children}
      </body>
    </html>
  );
}
