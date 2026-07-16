import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'StyleBuddy — Your AI Personal Stylist',
  description: 'Get complete outfit suggestions powered by AI. Real product links, budget-aware, curated for your style.',
  openGraph: {
    title: 'StyleBuddy — AI Personal Stylist',
    description: 'Get styled in 60 seconds. AI-curated outfits with real buy links.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#0f0f14',
              color: '#f0f0f5',
              border: '1px solid #2a2a36',
              borderRadius: '12px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
            },
            success: { iconTheme: { primary: '#d4a843', secondary: '#060608' } },
            error: { iconTheme: { primary: '#e04060', secondary: '#060608' } },
          }}
        />
      </body>
    </html>
  );
}
