import React from 'react';
import './Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      title: "LeetCode",
      description: "Solved 250+ coding problems and achieved a 2-star rating, demonstrating strong problem-solving and algorithmic skills.",
      icon: "🏆"
    },
    {
      title: "CodeChef",
      description: "Solved 400+ coding problems, improving coding proficiency and analytical thinking.",
      icon: "💻"
    },
    {
      title: "Cisco Networking Academy Certification",
      description: "Networking fundamentals and troubleshooting.",
      icon: "📜"
    },
    {
      title: "Hackathon Participant",
      description: "Participated in a national-level hackathon, showcasing teamwork and problem-solving skills.",
      icon: "🚀"
    },
    {
      title: "NPTEL Certifications",
      description: "Public Speaking Certificate & E-Business Certificate.",
      icon: "🏅"
    }
  ];

  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        
        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <div key={index} className="achievement-card glass-panel">
              <div className="achievement-icon">{item.icon}</div>
              <div className="achievement-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
