import React from 'react';
import './Stats.css';

const statsData = [
    { number: '5,000+', label: 'Students Enrolled' },
    { number: '200+', label: 'Expert Faculty' },
    { number: '50+', label: 'Programs Offered' },
    { number: '95%', label: 'Placement Rate' },
];

export default function Stats() {
    return (
        <div className="stats">
            {statsData.map((stat, index) => (
                <div className="stat-item" key={index}>
                    <h2>{stat.number}</h2>
                    <p>{stat.label}</p>
                </div>
            ))}
        </div>
    );
}
