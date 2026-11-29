import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: { default: 'yorCMO Alliance — Earn today. Scale tomorrow. Own what you build.', template: '%s · yorCMO Alliance' },
  description: 'Founded by Joe Frost, the yorCMO Alliance is a community for marketing entrepreneurs (CMOs, marketers, specialists and consultants) building firms they own: pipeline, the FROST framework, community and a member marketplace.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
