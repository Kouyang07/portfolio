import Image from 'next/image';

const frameClass = {
    card: 'relative aspect-[16/10] overflow-hidden bg-void sm:aspect-[5/3] lg:aspect-auto lg:min-h-[280px]',
    detailContain: 'relative aspect-[5/3] overflow-hidden bg-void',
    detailCover: 'relative aspect-[16/9] overflow-hidden bg-plate',
};

/**
 * Shared project image frame for list cards and detail pages.
 * @param {'card' | 'detail'} variant
 */
export default function ProjectImage({
    project,
    variant = 'card',
    priority = false,
    sizes,
    className = '',
}) {
    if (!project?.image) return null;

    const contain = project.imageFit === 'contain';
    const frame =
        variant === 'detail'
            ? contain
                ? frameClass.detailContain
                : frameClass.detailCover
            : frameClass.card;

    return (
        <div className={`${frame}${className ? ` ${className}` : ''}`}>
            <Image
                src={project.image}
                alt={project.name}
                fill
                priority={priority}
                sizes={sizes}
                className={contain ? 'object-contain' : 'object-cover'}
            />
        </div>
    );
}
