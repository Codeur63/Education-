import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logo from '../edusity_assets/logo.png';
import { Link } from 'react-scroll';
import menu_icon from '../edusity_assets/menu-icon.png';

export default function Navbar() {
    const [sticky, setSticky] = useState(false);
    const [menu, setMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 800);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    function toggleMenu() {
        setMenu((prev) => !prev);
    }

    return (
        <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
            <img src={logo} alt="Edusity logo" className="logo" />
            <ul className={menu ? '' : 'hide-mobile-menu'}>
                <li>
                    <Link to="hero" smooth={true} offset={0} duration={500}>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="program" smooth={true} offset={-200} duration={500}>
                        Programs
                    </Link>
                </li>
                <li>
                    <Link to="admissions" smooth={true} offset={-200} duration={500}>
                        Admissions
                    </Link>
                </li>
                <li>
                    <Link to="about" smooth={true} offset={-250} duration={500}>
                        About
                    </Link>
                </li>
                <li>
                    <Link to="campus" smooth={true} offset={-200} duration={500}>
                        Campus
                    </Link>
                </li>
                <li>
                    <Link to="studentlife" smooth={true} offset={-200} duration={500}>
                        Student Life
                    </Link>
                </li>
                <li>
                    <Link to="testimonials" smooth={true} offset={-250} duration={500}>
                        Testimonials
                    </Link>
                </li>
                <li>
                    <button className="btn">
                        <Link to="contact" smooth={true} offset={0} duration={500}>
                            Contact Us
                        </Link>
                    </button>
                </li>
            </ul>
            <img
                src={menu_icon}
                alt="Toggle menu"
                className="menu-icon"
                onClick={toggleMenu}
            />
        </nav>
    );
}
