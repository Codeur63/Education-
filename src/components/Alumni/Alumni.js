import React from 'react';
import './Alumni.css';
import user_1 from '../../edusity_assets/user-1.png';
import user_2 from '../../edusity_assets/user-2.png';
import user_3 from '../../edusity_assets/user-3.png';

const alumniData = [
    {
        img: user_1,
        name: 'Dr. Michael Foster',
        graduation: 'Class of 2015',
        role: 'Director of Education, Ministry of Education',
        text: 'Edusity gave me the foundation and confidence to pursue my passion for educational reform. The mentorship I received here shaped my career.',
    },
    {
        img: user_2,
        name: 'Prof. Laura Bennett',
        graduation: 'Class of 2012',
        role: 'Senior Researcher, Oxford University',
        text: 'The research opportunities and academic rigor at Edusity prepared me for a career in international academic research. I am forever grateful.',
    },
    {
        img: user_3,
        name: 'David Okonkwo',
        graduation: 'Class of 2018',
        role: 'Founder, EduTech Africa',
        text: 'From student to entrepreneur, Edusity taught me the skills and mindset to build a company that impacts education across Africa.',
    },
];

const stats = [
    { number: '25,000+', label: 'Alumni Worldwide' },
    { number: '120+', label: 'Countries Represented' },
    { number: '92%', label: 'Employed within 6 Months' },
];

export default function Alumni() {
    return (
        <div className="alumni">
            <div className="alumni-stats">
                {stats.map((stat, index) => (
                    <div className="alumni-stat" key={index}>
                        <h2>{stat.number}</h2>
                        <p>{stat.label}</p>
                    </div>
                ))}
            </div>
            <div className="alumni-stories">
                <div className="alumni-header">
                    <h3>Success Stories</h3>
                    <h2>Notable Alumni</h2>
                </div>
                <div className="alumni-grid">
                    {alumniData.map((alumni, index) => (
                        <div className="alumni-card" key={index}>
                            <div className="alumni-card-top">
                                <img src={alumni.img} alt={alumni.name} />
                                <div>
                                    <h4>{alumni.name}</h4>
                                    <span className="alumni-role">{alumni.role}</span>
                                    <span className="alumni-grad">{alumni.graduation}</span>
                                </div>
                            </div>
                            <p>{alumni.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
