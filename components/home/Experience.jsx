import { experience, skills } from '@/data/resumeData';

export default function Experience() {
    return (
        <section id="experience" className="section split">
            <div>
                <h2>Experience</h2>
                <div className="education">
                    <strong>University of Michigan</strong>
                    <p>B.S.E. Computer Science · May 2030</p>
                    <p>Ann Arbor, MI</p>
                </div>
            </div>
            <div className="positions">
                {experience.map(entry => (
                    <article key={entry.org} className="position">
                        <p className="date">{entry.date}</p>
                        <h3>{entry.role}</h3>
                        <p>{entry.org}</p>
                        <ul>
                            {entry.points.map(point => <li key={point}>{point}</li>)}
                        </ul>
                        {entry.awards && <p className="awards"><strong>Awards</strong> {entry.awards.join(' · ')}</p>}
                    </article>
                ))}
            </div>
            <section className="skills">
                <h3>Technical skills</h3>
                <dl>
                    {skills.map(group => (
                        <div key={group.label}>
                            <dt>{group.label}</dt>
                            <dd>{group.items.join(', ')}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </section>
    );
}
