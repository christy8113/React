import React from 'react';
import './Projects.css';

const projectList = [
  {
    title: 'Movie Ticket Booking',
    description: 'A Django-based app to book movie tickets with user authentication.',
    link: 'https://github.com/christy8113'
  },
  {
    title: 'Heart Disease Prediction',
    description: 'ML Flask app predicting heart disease using patient data.',
    link: 'https://github.com/christy8113'
  },
  {
    title: 'Brain Tumor Detection',
    description: 'Hybrid CNN+LSTM model detecting brain tumors from MRI scans.',
    link: 'https://github.com/christy8113'
  },
  {
    title: 'property price prediction',
    description: 'linear regression.',
    link: 'https://github.com/christy8113'
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured Projects</h2>
      <div className="project-grid">
        {projectList.map((project, index) => (
          <div key={index} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Code →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
