import { Syne, Source_Sans_3, IBM_Plex_Mono } from 'next/font/google';
import '../styles/globals.css';

const display = Syne({
    subsets: ['latin'],
    variable: '--font-display',
    weight: ['500', '600', '700', '800'],
});

const body = Source_Sans_3({
    subsets: ['latin'],
    variable: '--font-body',
    weight: ['400', '500', '600', '700'],
});

const mono = IBM_Plex_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    weight: ['400', '500'],
});

export const metadata = {
    title: 'Kaicheng Ouyang',
    description:
        'Full-stack software engineer building mobile products, computer vision research, commerce, and robotics.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
            <body className="min-h-screen bg-void font-body text-paper antialiased">
                {children}
            </body>
        </html>
    );
}
