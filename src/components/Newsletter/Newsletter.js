import React, { useState } from 'react';
import './Newsletter.css';
import white_arrow from '../../edusity_assets/white-arrow.png';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
        }
    };

    return (
        <div className="newsletter">
            <div className="newsletter-content">
                <h2>Stay Updated with Our Newsletter</h2>
                <p>
                    Subscribe to receive the latest news, event updates, and academic insights
                    delivered straight to your inbox.
                </p>
            </div>
            <form className="newsletter-form" onSubmit={handleSubmit}>
                {subscribed ? (
                    <p className="subscribe-success">
                        Thank you for subscribing! You will receive our updates soon.
                    </p>
                ) : (
                    <>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn dark-btn">
                            Subscribe <img src={white_arrow} alt="Arrow" />
                        </button>
                    </>
                )}
            </form>
        </div>
    );
}
