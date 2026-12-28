
import { useEffect, useState } from 'react';
import './Nav.css';
import Logo from '../../assets/Logo Humanitas.png';

export default function Nav() {

    const [activeSection, setActiveSection] = useState('home');

    const sections = [
        { id: 'home', name: 'Inicio' },
        { id: 'who-we-are', name: 'Quienes Somos' },
        { id: 'services', name: 'Prestaciones' },
        { id: 'Location', name: 'Ubicación' },
        { id: 'contact-us', name: 'Contactanos' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: '-30% 0px -60% 0px',
                threshold: 0
            }
        );

        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();

    }, []);

    return (
        <nav className="nav">

            <div className="nav-logo">
                <img src={Logo} alt="Logo" />
            </div>

            <div className="nav-links">
                {sections.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`nav-items ${
                            activeSection === section.id ? 'active' : ''
                        }`}
                    >
                        {section.name}
                    </a>
                ))}
            </div>

        </nav>
    );
}
