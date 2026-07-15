import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
    {
        question: 'What programs do you offer?',
        answer:
            'We offer a wide range of programs including Graduation Degrees, Masters Degrees, and Post Graduation programs in Education, Administration, Counseling, and Educational Leadership.',
    },
    {
        question: 'How can I apply for admission?',
        answer:
            'You can apply online through our admission portal or visit our campus admissions office. The process involves filling out an application form, submitting required documents, and attending an interview.',
    },
    {
        question: 'Are there scholarships available?',
        answer:
            'Yes, we offer merit-based scholarships, need-based financial aid, and various grants. Contact our financial aid office for more information on eligibility and application deadlines.',
    },
    {
        question: 'What is the student-to-faculty ratio?',
        answer:
            'We maintain a low student-to-faculty ratio of approximately 15:1 to ensure personalized attention and mentorship for every student.',
    },
    {
        question: 'Do you offer online classes?',
        answer:
            'Yes, we offer flexible online learning options for select programs, allowing students to balance their studies with professional and personal commitments.',
    },
];

function FAQItem({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`faq-item ${isOpen ? 'active' : ''}`}>
            <div className="faq-question" onClick={() => setIsOpen(!isOpen)}>
                <h3>{question}</h3>
                <span>{isOpen ? '-' : '+'}</span>
            </div>
            {isOpen && <p className="faq-answer">{answer}</p>}
        </div>
    );
}

export default function FAQ() {
    return (
        <div className="faq">
            <h2>Frequently Asked Questions</h2>
            {faqData.map((item, index) => (
                <FAQItem
                    key={index}
                    question={item.question}
                    answer={item.answer}
                />
            ))}
        </div>
    );
}
