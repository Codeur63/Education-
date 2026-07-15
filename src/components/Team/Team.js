import React from 'react';
import './Team.css';
import user_1 from '../../edusity_assets/user-1.png';
import user_2 from '../../edusity_assets/user-2.png';
import user_3 from '../../edusity_assets/user-3.png';

const teamData = [
    {
        img: user_1,
        name: 'Prof. William Jackson',
        role: 'Dean of Education',
    },
    {
        img: user_2,
        name: 'Dr. Sarah Mitchell',
        role: 'Head of Research',
    },
    {
        img: user_3,
        name: 'Prof. James Rodriguez',
        role: 'Director of Admissions',
    },
];

export default function Team() {
    return (
        <div className="team">
            {teamData.map((member, index) => (
                <div className="team-member" key={index}>
                    <img src={member.img} alt={member.name} />
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                </div>
            ))}
        </div>
    );
}
