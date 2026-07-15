import React from 'react';
import './Admissions.css';
import dark_arrow from '../../edusity_assets/dark-arrow.png';

const steps = [
    {
        number: '01',
        title: 'Online Application',
        text: 'Fill out the online application form with your personal and academic details. Upload required documents including transcripts and identification.',
    },
    {
        number: '02',
        title: 'Document Review',
        text: 'Our admissions committee carefully reviews each application, evaluating academic performance, extracurricular activities, and personal statements.',
    },
    {
        number: '03',
        title: 'Interview',
        text: 'Selected candidates are invited for an interview to assess their motivation, communication skills, and alignment with the university values.',
    },
    {
        number: '04',
        title: 'Enrollment',
        text: 'Accepted students receive an offer letter and can complete enrollment by paying the deposit and registering for courses.',
    },
];

const fees = [
    { program: 'Graduation Degree', tuition: '$12,000/year', duration: '4 Years' },
    { program: 'Masters Degree', tuition: '$18,000/year', duration: '2 Years' },
    { program: 'Post Graduation', tuition: '$22,000/year', duration: '1-2 Years' },
];

export default function Admissions() {
    return (
        <div className="admissions">
            <div className="admissions-steps">
                <h3>How to Apply</h3>
                <h2>Admission Process</h2>
                <div className="steps-grid">
                    {steps.map((step, index) => (
                        <div className="step-card" key={index}>
                            <span className="step-number">{step.number}</span>
                            <h4>{step.title}</h4>
                            <p>{step.text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="admissions-fees">
                <h3>Tuition & Fees</h3>
                <h2>Program Costs</h2>
                <div className="fees-table">
                    <div className="fees-header">
                        <span>Program</span>
                        <span>Tuition</span>
                        <span>Duration</span>
                    </div>
                    {fees.map((fee, index) => (
                        <div className="fees-row" key={index}>
                            <span>{fee.program}</span>
                            <span>{fee.tuition}</span>
                            <span>{fee.duration}</span>
                        </div>
                    ))}
                </div>
                <button className="btn dark-btn">
                    Apply Now <img src={dark_arrow} alt="Arrow" />
                </button>
            </div>
        </div>
    );
}
