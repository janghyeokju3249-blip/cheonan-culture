import type { Metadata, Viewport } from 'next';
import { AuthProvider } from '@/components/AuthProvider';
import Header from '@/components/Header';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';
import './globals.css';

export const metadata: Metadata = {
  title: '천안문화행사',
  description: '천안의 문화행사를 찾아보세요',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: '천안문화행사',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#5C6BC0',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="min-h-screen bg-gray-50 dark:bg-dark-bg">
        <AuthProvider>
          <Header />
          <PWAInstallPrompt />
          <main className="max-w-6xl mx-auto px-4 py-6">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
