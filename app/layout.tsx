import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { MobileContainer } from '@/components/MobileContainer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Periodic RPG',
  description: 'Action RPG based on the Periodic Table',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MobileContainer>
          {children}
        </MobileContainer>
      </body>
    </html>
  );
}
