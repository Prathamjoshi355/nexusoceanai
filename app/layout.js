import '../src/index.css';
import { RootClientWrapper } from './root-client-wrapper';

export const metadata = {
  title: 'Nexus Ocean AI - Maritime AI Solutions',
  description: 'Revolutionize Maritime with AI-Augmented Workforce. Optimize your business with domain-specific AI advisors.',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-nexus-navy text-white overflow-x-hidden">
        <RootClientWrapper>
          {children}
        </RootClientWrapper>
      </body>
    </html>
  );
}
