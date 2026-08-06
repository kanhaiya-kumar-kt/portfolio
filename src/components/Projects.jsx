import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: "Smart Hospital Management System",
      techStack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "JPA", "React.js", "Git"],
      points: [
        "Developed a scalable full-stack Hospital Management System to manage doctors, patients, and appointments efficiently.",
        "Designed layered MVC architecture with Controller, Service, Repository, DTO, and Entity layers.",
        "Built secure RESTful APIs with Spring Security implementing authentication and role-based authorization.",
        "Optimized database operations using PostgreSQL and Spring Data JPA, improving query performance.",
        "Implemented exception handling and validation mechanisms to improve application reliability."
      ],
      github: "https://github.com/kanhaiya-kumar-kt/smart-hospital-management"
    },
    {
      title: "SkillSwap - Skill Sharing Platform",
      techStack: ["Java", "Spring Boot", "Spring Security", "React.js", "MongoDB", "Tailwind CSS"],
      points: [
        "Developed a full-stack skill-sharing platform enabling users to connect, exchange skills, and collaborate.",
        "Designed and developed secure RESTful APIs using Spring Boot and Spring Security with JWT-based authentication.",
        "Implemented real-time communication features including chat and notifications using WebSockets and Socket.io.",
        "Built responsive frontend interfaces using React.js and Tailwind CSS.",
        "Integrated MongoDB and Cloudinary for scalable data and media management."
      ],
      github: "https://github.com/kanhaiya-kumar-kt/SKILL-SWAP"
    },
    {
      title: "Cricket Management System",
      techStack: ["Java", "Spring Boot", "MySQL", "HTML", "CSS"],
      points: [
        "Developed a full-stack Cricket Management System to manage teams, players, matches, and tournament records.",
        "Implemented CRUD operations using Spring Boot and MySQL for efficient data management.",
        "Designed a responsive and user-friendly interface using HTML and CSS for seamless navigation.",
        "Built RESTful APIs to enable smooth communication between the frontend and backend.",
        "Applied MVC architecture, input validation, and exception handling to improve application reliability."
      ],
      github: "https://github.com/kanhaiya-kumar-kt/Cricket-Management--Application"
    },
    {
      title: "Full Stack Contact Manager",
      techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JavaScript"],
      points: [
        "Built a responsive contact management application using React.js for an interactive and user-friendly interface.",
        "Developed RESTful APIs with Node.js and Express.js to handle contact management operations.",
        "Used MySQL to store and manage contact information with efficient CRUD functionality.",
        "Implemented reusable React components and JavaScript for better code maintainability and user experience.",
        "Integrated frontend and backend to enable seamless contact creation, updating, deletion, and retrieval."
      ],
      github: "https://github.com/kanhaiya-kumar-kt/MSDPROJECT",
      live: "https://msdproject-vggg.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      title="GitHub Repository"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="live-btn"
                      title="Live Demo"
                    >
                      Live
                    </a>
                  )}
                </div>
              </div>
              
              <ul className="project-points">
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              
              <div className="project-tech">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
