import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import Socials from './Socials';

export default function Footer() {
    return (
        <footer className="wrap">
            <div className="contact-row">
                <div>
                    <h2>Get in touch<span>.</span></h2>
                    <a href="mailto:kaicheng@kouyang.dev">
                        <span>kaicheng@kouyang.dev</span>
                        <FiArrowUpRight aria-hidden />
                    </a>
                </div>
                <Socials />
            </div>
            <div className="copyright">
                © {new Date().getFullYear()} Kaicheng Ouyang
                <a href="#top">Back to top <FiArrowUp aria-hidden /></a>
            </div>
        </footer>
    );
}
