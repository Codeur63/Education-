import React from 'react';
import './Blog.css';

const articles = [
    {
        date: 'Jul 10, 2024',
        category: 'Campus News',
        title: 'University Ranked Among Top 50 Education Institutions',
        text: 'We are proud to announce that our university has been recognized in the national rankings for academic excellence and research output.',
    },
    {
        date: 'Jun 28, 2024',
        category: 'Student Achievement',
        title: 'Students Win National Innovation Challenge',
        text: 'A team of five students from the Tech Club won first place at the National Student Innovation Challenge with their AI-powered learning platform.',
    },
    {
        date: 'Jun 15, 2024',
        category: 'Events',
        title: 'Annual Graduation Ceremony Highlights',
        text: 'Over 1,200 students graduated this year in a ceremony attended by distinguished guests and industry leaders. Here are the key moments.',
    },
];

export default function Blog() {
    return (
        <div className="blog">
            <div className="blog-header">
                <h3>Latest News</h3>
                <h2>From Our Blog</h2>
            </div>
            <div className="blog-grid">
                {articles.map((article, index) => (
                    <div className="blog-card" key={index}>
                        <div className="blog-meta">
                            <span className="blog-category">{article.category}</span>
                            <span className="blog-date">{article.date}</span>
                        </div>
                        <h4>{article.title}</h4>
                        <p>{article.text}</p>
                        <span className="read-more">Read more &rarr;</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
