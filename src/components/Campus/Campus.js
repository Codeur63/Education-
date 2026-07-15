import React from 'react';
import './Campus.css';
import gallery_1 from '../../edusity_assets/gallery-1.png';
import gallery_2 from '../../edusity_assets/gallery-2.png';
import gallery_3 from '../../edusity_assets/gallery-3.png';
import gallery_4 from '../../edusity_assets/gallery-4.png';
import white_arrow from '../../edusity_assets/white-arrow.png';

const galleryImages = [
    { src: gallery_1, alt: 'Campus building' },
    { src: gallery_2, alt: 'Library' },
    { src: gallery_3, alt: 'Student center' },
    { src: gallery_4, alt: 'Sports facility' },
];

export default function Campus() {
    return (
        <div className="campus">
            <div className="gallery">
                {galleryImages.map((img, index) => (
                    <img src={img.src} alt={img.alt} key={index} />
                ))}
            </div>
            <button className="btn white-btn">
                See more here <img src={white_arrow} alt="Arrow" />
            </button>
        </div>
    );
}
