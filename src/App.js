import './App.css';
import React from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero/Hero';
import Programs from './components/Programs/Programs';
import Title from './components/Title/Title';
import About from './components/About/About';
import Campus from './components/Campus/Campus';
import Stats from './components/Stats/Stats';
import Admissions from './components/Admissions/Admissions';
import Team from './components/Team/Team';
import StudentLife from './components/StudentLife/StudentLife';
import AcademicCalendar from './components/AcademicCalendar/AcademicCalendar';
import Testimonials from './components/Testimonials/Testimonials';
import Alumni from './components/Alumni/Alumni';
import Blog from './components/Blog/Blog';
import FAQ from './components/FAQ/FAQ';
import Contact from './components/Contact/Contact';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';

function App() {
    return (
        <div>
            <Navbar />
            <Hero />
            <div className="container">
                <Title subTitle="Our Program" title="What We Offer" />
                <Programs />
                <Title subTitle="About" title="About Campus" />
                <About />
                <Title subTitle="Gallery" title="Campus Photos" />
                <Campus />
                <Stats />
                <Title subTitle="Admissions" title="How to Join Us" />
                <Admissions />
                <Title subTitle="Our Team" title="Meet the Professors" />
                <Team />
                <Title subTitle="Student Life" title="Clubs & Activities" />
                <StudentLife />
                <Title subTitle="Calendar" title="Academic Calendar" />
                <AcademicCalendar />
                <Title subTitle="Testimonials" title="What Students Say" />
                <Testimonials />
                <Title subTitle="Alumni" title="Our Success Stories" />
                <Alumni />
                <Title subTitle="News" title="From Our Blog" />
                <Blog />
                <FAQ />
                <Title subTitle="Contact Us" title="Get in Touch" />
                <Contact />
                <Newsletter />
            </div>
            <Footer />
        </div>
    );
}

export default App;
