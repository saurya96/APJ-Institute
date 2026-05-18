import React from 'react';
import './Highlights.css';

const highlightsData = [
  {
    icon: 'fas fa-university',
    title: 'Best Faculty',
    description: 'Top Ranked college campus',
  },
  {
    icon: 'fas fa-graduation-cap',
    title: '10 Years',
    description: 'of Excellence in Education',
  },
  {
    icon: 'fas fa-users',
    title: 'Social',
    description: 'Activities round year',
  },
  {
    icon: 'fas fa-briefcase',
    title: 'Placements',
    description: 'Best Packages from Top companies',
  },
  {
    icon: 'fas fa-gift',
    title: 'Package',
    description: 'Highest Salary package',
  },
];

const Highlights = () => {
  return (
    <section className="highlights">
      {highlightsData.map((item, index) => (
        <div className="highlight-item" key={index}>
          <i className={item.icon}></i>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </section>
  );
};

export default Highlights;