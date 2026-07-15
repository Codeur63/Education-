import React from 'react';
import './Contact.css';
import msg from '../../edusity_assets/msg-icon.png';
import phone from '../../edusity_assets/phone-icon.png';
import mail from '../../edusity_assets/mail-icon.png';
import adresse from '../../edusity_assets/location-icon.png';
import white_arrow from '../../edusity_assets/white-arrow.png';

export default function Contact() {
    const [result, setResult] = React.useState('');

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult('Sending...');
        const formData = new FormData(event.target);

        formData.append(
            'access_key',
            process.env.REACT_APP_WEB3FORMS_KEY
        );

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData,
        });

        const data = await response.json();

        if (data.success) {
            setResult('Form Submitted Successfully');
            event.target.reset();
        } else {
            console.log('Error', data);
            setResult(data.message);
        }
    };

    return (
        <div className="contact">
            <div className="contact-col">
                <h3>
                    Send us a message <img src={msg} alt="Message icon" />
                </h3>
                <p>
                    Feel free to reach out through the contact form or find our contact information
                    below. Your feedback, questions, and suggestions are important to us as we strive
                    to provide exceptional service to our university community.
                </p>
                <ul>
                    <li>
                        <img src={mail} alt="Email" />
                        Contact@Edusity.com
                    </li>
                    <li>
                        <img src={phone} alt="Phone" />
                        +237 6 9076 45 21
                    </li>
                    <li>
                        <img src={adresse} alt="Address" />
                        77 Massachusetts Ave, Cambridge, Cameroon
                        <br />
                        MA 02139, United States
                    </li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label htmlFor="contact-name">Your name</label>
                    <input
                        type="text"
                        name="name"
                        id="contact-name"
                        placeholder="Enter your name"
                        required
                    />
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        id="contact-phone"
                        placeholder="Enter your mobile phone"
                        required
                    />
                    <label htmlFor="contact-message">Write your message here</label>
                    <textarea
                        name="message"
                        id="contact-message"
                        cols="30"
                        rows="10"
                        placeholder="Enter your message"
                        required
                    ></textarea>
                    <button type="submit" className="btn dark-btn">
                        Submit <img src={white_arrow} alt="Arrow" />
                    </button>
                </form>
                <span>{result}</span>
            </div>
        </div>
    );
}
