import { FiArrowDown, FiArrowUpRight, FiPlus } from 'react-icons/fi';
import { CourtMapping, PlayerPose, Contacts, Flight, Patterns } from './PipelineFigures';
import styles from './MintonixCase.module.css';

const figures = [CourtMapping, PlayerPose, Contacts, Flight, Patterns];

export default function MintonixCase({ project }) {
    return (
        <>
            <header className={styles.intro}>
                <div>
                    <p className="date">{project.type} · {project.date}</p>
                    <h1>{project.name}<span>.</span></h1>
                </div>
                <div className={styles.lead}>
                    <p>{project.summary}</p>
                    <a href="#how-it-works">How it works <FiArrowDown aria-hidden /></a>
                </div>
            </header>

            <figure>
                <iframe
                    title="Mintonix match viewer — Shi Yu Qi vs Viktor Axelsen, Denmark Open 2025"
                    src={`${project.externalUrl}?view=analyze&shot=g2-13-16.8`}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className={styles.viewer}
                />
                <figcaption className={styles.caption}>
                    <span>Denmark Open 2025 · Game 2, 13–16 · Select <strong>Back to video</strong> to watch the broadcast.</span>
                    <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                        Open full match <FiArrowUpRight aria-hidden />
                    </a>
                </figcaption>
            </figure>

            <section id="how-it-works" className={styles.workflow}>
                <h2>How Mintonix works</h2>
                <p className={styles.context}>
                    Follow the eight shots at 13–16 in game two of the Denmark Open.
                    Use the eye icon to compare Mintonix’s estimates with the original frames from{' '}
                    <a href="https://www.youtube.com/watch?v=9WVwZSzixh0&amp;t=2900s" target="_blank" rel="noopener noreferrer">BWF TV</a>.
                </p>
                <ol className={styles.steps}>
                    {project.steps.map(({ title, summary, reason, note }, index) => {
                        const Figure = figures[index];
                        return (
                            <li key={title} id={`step-${index + 1}`}>
                                <div className={styles.explanation}>
                                    <span className={styles.number} aria-hidden>0{index + 1}</span>
                                    <h3>{title}</h3>
                                    <p>{summary}</p>
                                    <p><strong>Why it matters</strong> {reason}</p>
                                    <details>
                                        <summary>
                                            <FiPlus aria-hidden /> Technical details
                                            <span className="sr-only"> for {title.toLowerCase()}</span>
                                        </summary>
                                        <p>{note}</p>
                                    </details>
                                </div>
                                <Figure />
                            </li>
                        );
                    })}
                </ol>
            </section>

            <section className={styles.scale}>
                <h2>Processing a match library</h2>
                <p>
                    I built Dyno to run the five steps on rented RTX 5090 GPUs and Macs.
                    It logs each run to Backblaze B2 and releases idle machines to keep GPU costs down.
                    I’ve processed over 100 professional matches and 125 hours of footage.
                </p>
                <ul className="tags">
                    {project.tech.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
            </section>
        </>
    );
}
