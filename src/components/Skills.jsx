import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "Python", "C", "SQL", "PL/SQL"]
    },
    {
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Oracle APEX"]
    },
    {
      title: "Backend",
      skills: ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "Spring Data JPA", "REST APIs", "Microservices"]
    },
    {
      title: "Databases",
      skills: ["Oracle Database", "MySQL", "PostgreSQL", "MongoDB"]
    },
    {
      title: "Core CS",
      skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks"]
    },
    {
      title: "Tools & IDEs",
      skills: ["Git", "GitHub", "GitLab", "Postman", "IntelliJ IDEA", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category glass-panel">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
