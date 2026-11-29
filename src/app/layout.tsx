import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['500','600','700'], variable: '--font-poppins', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Gadget Gali', template: '%s | Gadget Gali' },
  description: 'Mobile gadgets and everyday essentials across Pakistan.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable}`}>{children}</body>
    </html>
  );
}
