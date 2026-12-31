import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { notableProjects } from '@/data/projectsData';
import FrcCase from './FrcCase';
import MintonixCase from './MintonixCase';
import ProjectImage from './ProjectImage';

function ProjectStory({ project }) {
    return (
        <>
            <header>
                <p className="date">{project.type} · {project.date}</p>
                <h1>{project.name}<span>.</span></h1>
                <p>{project.summary}</p>
                <ul className="tags">
                    {project.tech.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
                {project.externalUrl && (
                    <a className="pill" href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                        View on GitHub <FiArrowUpRight />
                    </a>
                )}
            </header>
            <ProjectImage project={project} detail />
            {project.details.map(({ title, paragraphs }) => (
                <section key={title}>
                    <h2>{title}</h2>
                    {paragraphs.map(text => <p key={text}>{text}</p>)}
                </section>
            ))}
        </>
    );
}

const caseStudies = { mintonix: MintonixCase, frc: FrcCase };

export default function ProjectDetail({ project }) {
    const Case = caseStudies[project.id] ?? ProjectStory;
    const index = notableProjects.findIndex(item => item.id === project.id);
    const next = notableProjects[(index + 1) % notableProjects.length];

    return (
        <main id="main" className="wrap">
            <article className={Case === ProjectStory ? 'detail' : 'detail wide-case'}>
                <Link className="back" href="/#projects"><FiArrowLeft /> All projects</Link>
                <Case project={project} />
                <nav aria-label="Projects">
                    <Link className="back" href="/#projects"><FiArrowLeft /> All projects</Link>
                    <Link href={`/projects/${next.id}`}>{next.shortName || next.name} <FiArrowRight /></Link>
                </nav>
            </article>
        </main>
    );
}
