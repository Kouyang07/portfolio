import Image from 'next/image';

function MintonixCover() {
    return (
        <svg className="cover" viewBox="0 0 640 384" aria-hidden="true">
            <defs>
                <linearGradient id="court" x1="0" x2="1" y1=".9" y2="0">
                    <stop stopColor="#071332" />
                    <stop offset="1" stopColor="#173862" />
                </linearGradient>
                <filter id="grain">
                    <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" />
                </filter>
            </defs>
            <path fill="url(#court)" d="M0 0H640V384H0Z" />
            <g stroke="#428be3" strokeWidth="6" opacity=".5" transform="rotate(-27 320 192)">
                <path d="M-100 46H740M-100 85H740M-100 338H740M-100 295H740M81 46V338M520 46V338M572 46V338M-100 192H81M520 192H740" />
            </g>
            <path filter="url(#grain)" opacity=".2" d="M0 0H640V384H0Z" />
            <image href="/projects/mintonix-mark.png" x="149" y="150" width="71" height="80" />
            <text x="235" y="211" fill="white" fontSize="64" fontWeight="640" letterSpacing="-3">Mintonix</text>
        </svg>
    );
}

export default function ProjectImage({ project, detail = false }) {
    const className = `project-image ${project.id}`;
    if (project.id === 'mintonix') {
        return <div className={className}><MintonixCover /></div>;
    }

    const image = (
        <Image src={project.image} alt={detail ? project.imageAlt : ''} fill
            sizes={detail ? '(max-width: 860px) 90vw, 760px' : '(max-width: 740px) 90vw, 590px'}
            priority={detail} />
    );

    if (detail && project.id === 'fractal') {
        return (
            <a className={className} href={project.image} target="_blank" rel="noopener noreferrer">
                {image}
                <span className="sr-only">Open full-size screenshot in a new tab</span>
            </a>
        );
    }

    return <div className={className}>{image}</div>;
}
