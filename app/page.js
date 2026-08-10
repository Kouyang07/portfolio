'use client'

import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import ProjectShowcase from '@/components/home/ProjectShowcase';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-void">
            <Hero />
            <About />
            <ProjectShowcase />
            <Footer />
        </main>
    );
}
