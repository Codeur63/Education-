import React from 'react';
import './StudentLife.css';

const clubs = [
    {
        icon: '🎭',
        name: 'Drama Club',
        text: 'Express yourself through theater, improvisation, and annual stage performances.',
    },
    {
        icon: '⚽',
        name: 'Sports Society',
        text: 'Join competitive teams in football, basketball, tennis, and athletics.',
    },
    {
        icon: '💻',
        name: 'Tech Club',
        text: 'Explore coding, robotics, and innovation through hands-on projects and hackathons.',
    },
    {
        icon: '🎵',
        name: 'Music Ensemble',
        text: 'Perform in choirs, bands, and orchestras at campus events and competitions.',
    },
    {
        icon: '📚',
        name: 'Literary Society',
        text: 'Engage in book clubs, creative writing workshops, and poetry slams.',
    },
    {
        icon: '🌿',
        name: 'Environmental Club',
        text: 'Lead sustainability initiatives, tree planting, and eco-awareness campaigns.',
    },
];

const events = [
    { date: 'Sep 15', title: 'Welcome Week', location: 'Main Campus' },
    { date: 'Oct 22', title: 'Annual Sports Day', location: 'University Stadium' },
    { date: 'Nov 10', title: 'Tech Innovation Summit', location: 'Auditorium Hall' },
    { date: 'Dec 05', title: 'Winter Gala Night', location: 'Student Center' },
];

export default function StudentLife() {
    return (
        <div className="student-life">
            <div className="clubs-section">
                <div className="clubs-header">
                    <h3>Get Involved</h3>
                    <h2>Clubs & Activities</h2>
                </div>
                <div className="clubs-grid">
                    {clubs.map((club, index) => (
                        <div className="club-card" key={index}>
                            <span className="club-icon">{club.icon}</span>
                            <h4>{club.name}</h4>
                            <p>{club.text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="events-section">
                <h3>What's Happening</h3>
                <h2>Upcoming Events</h2>
                <div className="events-list">
                    {events.map((event, index) => (
                        <div className="event-card" key={index}>
                            <div className="event-date">
                                <span>{event.date}</span>
                            </div>
                            <div className="event-info">
                                <h4>{event.title}</h4>
                                <p>{event.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
