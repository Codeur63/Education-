import React from 'react';
import './AcademicCalendar.css';

const semesters = [
    {
        name: 'Fall Semester',
        period: 'September - December 2024',
        events: [
            { date: 'Sep 2', event: 'Semester Begins' },
            { date: 'Sep 9', event: 'Add/Drop Period Ends' },
            { date: 'Oct 14', event: 'Mid-term Examinations' },
            { date: 'Nov 18', event: 'Course Registration for Spring' },
            { date: 'Dec 9', event: 'Final Examinations' },
            { date: 'Dec 20', event: 'Semester Ends' },
        ],
    },
    {
        name: 'Spring Semester',
        period: 'January - May 2025',
        events: [
            { date: 'Jan 6', event: 'Semester Begins' },
            { date: 'Jan 13', event: 'Add/Drop Period Ends' },
            { date: 'Feb 24', event: 'Mid-term Examinations' },
            { date: 'Apr 7', event: 'Course Registration for Fall' },
            { date: 'May 5', event: 'Final Examinations' },
            { date: 'May 23', event: 'Commencement Ceremony' },
        ],
    },
];

export default function AcademicCalendar() {
    return (
        <div className="academic-calendar">
            {semesters.map((semester, index) => (
                <div className="semester-block" key={index}>
                    <div className="semester-header">
                        <h3>{semester.name}</h3>
                        <span>{semester.period}</span>
                    </div>
                    <div className="semester-events">
                        {semester.events.map((item, i) => (
                            <div className="semester-event" key={i}>
                                <span className="event-date-badge">{item.date}</span>
                                <span className="event-name">{item.event}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
