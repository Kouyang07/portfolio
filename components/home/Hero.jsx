import { FiArrowDown } from 'react-icons/fi';
import Socials from '../Socials';
import Rally from '../projects/Rally';

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="name">
            <div>
                <p className="availability">Open to Summer 2027 internships</p>
                <h1 id="name">Kaicheng<br />Ouyang<span>.</span></h1>
                <p className="intro">
                    I’m a computer science student at the <strong>University of Michigan</strong> working on
                    computer vision, robotics, and sports analytics.
                </p>
                <div className="hero-actions">
                    <a className="pill" href="#projects">View projects <FiArrowDown aria-hidden /></a>
                    <Socials />
                </div>
            </div>
            <Rally />
        </section>
    );
}
