import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import ProjectImage from '@/components/projects/ProjectImage';
import { notableProjects } from '@/data/projectsData';

export default function ProjectShowcase() {
    return (
        <section id="projects" className="section">
            <div className="section-head">
                <h2>Selected projects</h2>
            </div>
            <div className="project-grid">
                {notableProjects.map(project => (
                    <Link key={project.id} className="project" href={`/projects/${project.id}`}>
                        <ProjectImage project={project} />
                        <div className="project-intro">
                            <h3>{project.shortName || project.name}</h3>
                            <p>{project.caption}</p>
                        </div>
                        <FiArrowUpRight aria-hidden />
                        <ul className="tags">
                            {project.tech.slice(0, 3).map(tech => <li key={tech}>{tech}</li>)}
                        </ul>
                    </Link>
                ))}
            </div>
        </section>
    );
}
