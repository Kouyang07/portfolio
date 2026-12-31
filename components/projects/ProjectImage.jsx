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

function FractalCover() {
    return (
        <svg className="cover" viewBox="0 0 640 384" aria-hidden="true">
            <defs>
                <linearGradient id="fold" x2="1" y2="1">
                    <stop stopColor="#ffeac3" />
                    <stop offset=".54" stopColor="#ff8b4c" />
                    <stop offset="1" stopColor="#e74620" />
                </linearGradient>
            </defs>
            <path fill="#f65b27" d="M0 0H640V384H0Z" />
            {Array.from({ length: 26 }, (_, i) => (
                <rect key={i} x="-255" y="-255" width="510" height="510" rx="20"
                    fill="url(#fold)" stroke="#ae321b" strokeWidth="2"
                    transform={`translate(320 192) rotate(${i * 9}) scale(${0.914 ** i})`} />
            ))}
        </svg>
    );
}

export default function ProjectImage({ project, detail = false }) {
    return (
        <div className={`project-image ${project.id}`}>
            {project.id === 'fractal' ? <FractalCover /> :
                project.id === 'mintonix' ? <MintonixCover /> :
                    <Image src={project.image} alt={detail ? project.imageAlt : ''} fill
                        sizes={detail ? '(max-width: 800px) 90vw, 760px' : '(max-width: 680px) 90vw, 590px'}
                        priority={detail} />}
        </div>
    );
}
