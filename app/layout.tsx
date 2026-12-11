import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import AppChrome from './components/AppChrome';
import { site, siteUrl } from './data/site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const title = `${site.name} — ${site.title}`;
const description =
  'Portfolio of Darshan Goswami, a Full Stack Developer and MERN Stack Developer. Explore projects, experience, skills, certifications and get in touch.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: `${site.name} Portfolio`,
  keywords: [
    site.name,
    'Full Stack Developer',
    'MERN Stack Developer',
    'React Developer',
    'Node.js Developer',
    'Web Developer Portfolio',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description,
    siteName: `${site.name} Portfolio`,
    images: [
      {
        url: '/images/darshan-2.jpg',
        width: 768,
        height: 1024,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/darshan-2.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: siteUrl,
  image: `${siteUrl}/images/darshan-2.jpg`,
  jobTitle: site.title,
  email: site.email,
  description,
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript'],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('site-theme');
    var isDark = stored ? stored === 'dark' : true;
    document.documentElement.classList.add(isDark ? 'theme-dark' : 'theme-light');
  } catch (e) {
    document.documentElement.classList.add('theme-dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
