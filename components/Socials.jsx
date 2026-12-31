import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

export default function Socials() {
    return (
        <div className="socials">
            <a className="icon-button" href="https://github.com/Kouyang07" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
            </a>
            <a className="icon-button" href="https://www.linkedin.com/in/kaicheng-ouyang" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
            </a>
            <a className="icon-button" href="mailto:kaicheng@kouyang.dev" aria-label="Email Kaicheng">
                <FiMail />
            </a>
        </div>
    );
}
