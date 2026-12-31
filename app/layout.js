import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import '../styles/globals.css';

export const metadata = {
    title: 'Kaicheng Ouyang',
    icons: { icon: '/icon.svg' },
    description:
        'U-M computer science student building Mintonix (3D reconstruction for badminton), robotics software, and mobile and web apps.',
};

// Apply the saved palette before the first paint, including on project pages.
const initialTheme = `try {
    if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch {}`;

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
            <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
            <body id="top">
                <a className="skip" href="#main">Skip to content</a>
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}
