import Hero from '@/components/home/Hero';
import Experience from '@/components/home/Experience';
import ProjectShowcase from '@/components/home/ProjectShowcase';

export default function Home() {
    return (
        <main id="main" className="wrap">
            <Hero />
            <ProjectShowcase />
            <Experience />
        </main>
    );
}
