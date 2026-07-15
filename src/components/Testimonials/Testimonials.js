import React, { useRef } from 'react';
import './Testimonials.css';
import next_icon from '../../edusity_assets/next-icon.png';
import back_icon from '../../edusity_assets/back-icon.png';
import user_1 from '../../edusity_assets/user-1.png';
import user_2 from '../../edusity_assets/user-2.png';
import user_3 from '../../edusity_assets/user-3.png';
import user_4 from '../../edusity_assets/user-4.png';

const testimonialsData = [
    {
        img: user_1,
        name: 'William Jackson',
        location: 'Edusity, USA',
        text: 'Choosing to pursue my degree at Edusity was one of the best decisions I have ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.',
    },
    {
        img: user_2,
        name: 'Sarah Mitchell',
        location: 'Edusity, Canada',
        text: 'The professors here are incredibly dedicated and the curriculum is both challenging and rewarding. I feel well-prepared for my career thanks to the hands-on experience and mentorship I received.',
    },
    {
        img: user_3,
        name: 'James Rodriguez',
        location: 'Edusity, UK',
        text: 'Edusity provided me with a world-class education and a global perspective. The diverse student body and international programs made my learning experience truly enriching.',
    },
    {
        img: user_4,
        name: 'Emily Chen',
        location: 'Edusity, Australia',
        text: 'From day one, I felt welcomed and supported. The university offers amazing resources and the campus life is vibrant. I would recommend Edusity to anyone looking for a top-tier education.',
    },
];

export default function Testimonials() {
    const slider = useRef();
    const txRef = useRef(0);

    function slideForward() {
        if (txRef.current > -50) {
            txRef.current -= 25;
        }
        slider.current.style.transform = `translateX(${txRef.current}%)`;
    }

    function slideBackward() {
        if (txRef.current < 0) {
            txRef.current += 25;
        }
        slider.current.style.transform = `translateX(${txRef.current}%)`;
    }

    return (
        <div className="testimonials">
            <img
                src={next_icon}
                alt="Next testimonial"
                className="next-btn"
                onClick={slideForward}
            />
            <img
                src={back_icon}
                alt="Previous testimonial"
                className="back-btn"
                onClick={slideBackward}
            />
            <div className="slider">
                <ul ref={slider}>
                    {testimonialsData.map((item, index) => (
                        <li key={index}>
                            <div className="slide">
                                <div className="user-info">
                                    <img src={item.img} alt={item.name} />
                                    <div>
                                        <h3>{item.name}</h3>
                                        <span>{item.location}</span>
                                    </div>
                                </div>
                                <p>{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
