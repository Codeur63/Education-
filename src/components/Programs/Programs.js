import React from 'react';
import './Programs.css';
import program_1 from '../../edusity_assets/program-1.png';
import program_2 from '../../edusity_assets/program-2.png';
import program_3 from '../../edusity_assets/program-3.png';
import program_icon_1 from '../../edusity_assets/program-icon-1.png';
import program_icon_2 from '../../edusity_assets/program-icon-2.png';
import program_icon_3 from '../../edusity_assets/program-icon-3.png';

const programsData = [
    { img: program_1, icon: program_icon_1, title: 'Graduation Degree' },
    { img: program_2, icon: program_icon_2, title: 'Masters Degree' },
    { img: program_3, icon: program_icon_3, title: 'Post Graduation' },
];

export default function Programs() {
    return (
        <div className="programs">
            {programsData.map((program, index) => (
                <div className="program" key={index}>
                    <img src={program.img} alt={program.title} />
                    <div className="caption">
                        <img src={program.icon} alt={`${program.title} icon`} />
                        <p>{program.title}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
