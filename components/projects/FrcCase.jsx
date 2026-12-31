import { FiArrowDownRight, FiArrowUpRight, FiAward, FiGithub } from 'react-icons/fi';
import RobotPhoto from './RobotPhoto';
import styles from './FrcCase.module.css';

function RobotSeason({ season, github }) {
    const { year, game, title, image, alt, features, result, repo } = season;

    return (
        <section className={styles.season} id={`season-${year}`} aria-labelledby={`robot-${year}`}>
            <div className={styles.heading}>
                <div className={styles.game}>{year} · {game}</div>
                <h2 id={`robot-${year}`}>{title}</h2>
            </div>
            <figure className={styles.media}>
                <RobotPhoto image={image} alt={alt} year={year} name={title} />
                {result && (
                    <figcaption>
                        <a href={`https://www.thebluealliance.com/team/2872/${year}`} target="_blank" rel="noopener noreferrer">
                            <FiAward aria-hidden /> {result} <FiArrowUpRight aria-hidden />
                        </a>
                    </figcaption>
                )}
            </figure>
            <div className={styles.description}>
                <dl className={styles.features}>
                    {features.map(([name, explanation]) => (
                        <div key={name}>
                            <dt>{name}</dt>
                            <dd>{explanation}</dd>
                        </div>
                    ))}
                </dl>
                <a href={github + repo} target="_blank" rel="noopener noreferrer">
                    <FiGithub aria-hidden /> {year} robot code <FiArrowUpRight aria-hidden />
                </a>
            </div>
        </section>
    );
}

export default function FrcCase({ project }) {
    return (
        <>
            <header className={styles.intro}>
                <div>
                    <p className="date">Lead programmer & captain <span>· {project.date}</span></p>
                    <h1>FRC Team 2872<span>.</span></h1>
                </div>
                <div className={styles.lead}>
                    <p>{project.summary}</p>
                    <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                        <FiGithub aria-hidden /> Team GitHub <FiArrowUpRight aria-hidden />
                    </a>
                </div>
            </header>

            <nav className={styles.years} aria-label="FRC seasons">
                {project.seasons.map(({ year, game }) => (
                    <a key={year} href={`#season-${year}`}>
                        {year} <span>{game}</span><FiArrowDownRight aria-hidden />
                    </a>
                ))}
            </nav>
            {project.seasons.map(season => (
                <RobotSeason key={season.year} season={season} github={project.externalUrl} />
            ))}

            <div className={styles.credits}>
                Robot photos
                <a href="https://www.team2872.org/robot" target="_blank" rel="noopener noreferrer">
                    Team 2872 (2023–25) <FiArrowUpRight aria-hidden />
                </a>
                <a href="https://www.thebluealliance.com/team/2872/2026#media" target="_blank" rel="noopener noreferrer">
                    The Blue Alliance (2026) <FiArrowUpRight aria-hidden />
                </a>
            </div>
            <div className={styles.extra}>
                {project.details.map(({ title, paragraphs }) => (
                    <section key={title}>
                        <h2>{title}</h2>
                        {paragraphs.map(text => <p key={text}>{text}</p>)}
                    </section>
                ))}
            </div>
            <ul className="tags">
                {project.tech.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
        </>
    );
}
