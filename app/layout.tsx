import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/contexts/ThemeContext';
import { HistoryProvider } from '@/lib/contexts/HistoryContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import HistoryPanel from '@/components/layout/HistoryPanel';

export const dynamic = 'force-dynamic';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ContentCraft - AI Writing & SEO Tools Suite',
  description: 'Professional AI-powered writing tools for content creation, SEO optimization, grammar checking, and more.',
  keywords: 'AI writing, grammar checker, plagiarism detector, paraphrasing tool, SEO tools, content generator',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider>
          <HistoryProvider>
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <Header />
                <main className="flex-1">
                  {children}
                </main>
                <Footer />
              </div>
            </div>
            <HistoryPanel />
          </HistoryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
