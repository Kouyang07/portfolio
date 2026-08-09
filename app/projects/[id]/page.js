import { notFound } from 'next/navigation';
import ProjectDetail from '@/components/projects/ProjectDetail';
import { getAllProjectIds, getProjectById } from '@/data/projectsData';

export function generateStaticParams() {
    return getAllProjectIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const project = getProjectById(id);

    if (!project) {
        return { title: 'Project not found | Kaicheng' };
    }

    return {
        title: `${project.name} | Kaicheng`,
        description: project.summary || `${project.name} — ${project.type}`,
    };
}

export default async function ProjectPage({ params }) {
    const { id } = await params;
    const project = getProjectById(id);

    if (!project) {
        notFound();
    }

    return <ProjectDetail project={project} />;
}
