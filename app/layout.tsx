import type {Metadata} from 'next';
import './globals.css';
import { Inter, Space_Grotesk } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/sonner";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shop Internet Online | Compare ISPs & Find the Best Deals',
  description: 'Compare top internet providers, check availability in your area, and find the perfect plan for your home. Fast, reliable, and premium ISP comparison.',
  keywords: 'internet providers, ISP comparison, broadband, fiber internet, Xfinity, internet deals, internet plans',
  openGraph: {
    title: 'Shop Internet Online | Compare Internet Providers',
    description: 'Find the best internet deals and compare providers in your area automatically.',
    type: 'website',
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("font-sans antialiased", inter.variable, spaceGrotesk.variable)}>
      <body suppressHydrationWarning className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col relative">
          {children}
        </main>
        
        {/* Sticky Floating Contact */}
        <a href="tel:+18662541870" className="fixed bottom-8 right-8 z-[100] hidden sm:block">
          <div className="bg-white rounded-full shadow-2xl border border-slate-100 p-1 flex items-center pr-6 gap-3 cursor-pointer hover:shadow-xl transition-all">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 004.587 4.587l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Speak to an Expert</span>
              <span className="text-sm font-bold text-slate-800 tracking-tight">Call us</span>
            </div>
          </div>
        </a>

        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
