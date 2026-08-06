import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text glass-panel">
            <p>
              I am a dedicated Computer Science and Engineering student at Vignan's Foundation for Science, Technology and Research (2023 - 2027), driven by a passion for creating impactful software solutions. My journey in tech has equipped me with a robust foundation in Data Structures, Algorithms, OOP, and Database Management.
            </p>
            <p>
              Beyond the classroom, I am an active participant in competitive programming, having solved over 250 problems on LeetCode and 400+ on CodeChef. I thrive in hackathons and collaborative environments, previously serving as an Event Coordinator for Vignan Mahotsav 2026.
            </p>
            
            <div className="education-timeline">
              <h3 className="timeline-title">Education</h3>
              
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>B.Tech in Computer Science and Engineering</h4>
                  <p className="timeline-institution">Vignan's Foundation for Science, Technology and Research, Vadlamudi</p>
                  <span className="timeline-date">2023 — 2027</span>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Senior Secondary (12th)</h4>
                  <p className="timeline-institution">
                    Munshi Singh College, Motihari (State Board)
                    <p className="timeline-marks">
                      Marks: <strong>71%</strong>
                    </p>
                  </p>
                  <span className="timeline-date">2021 — 2023</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Secondary (10th)</h4>
                  <p className="timeline-institution">
                    Sri B.B.L.N.H.S. Pattibokaney, East Champaran (BSEB)
                    <p className="timeline-marks">
                      Marks: <strong>86.6%</strong>
                    </p>
                  </p>
                  {/* <p className="timeline-marks">
                    Marks: <strong>86.6%</strong>
                  </p> */}
                  <span className="timeline-date">2020 — 2021</span>
                </div>
              </div>

            </div>
          </div>
          
          <div className="about-stats">
            <div className="stat-card glass-panel">
              <h3>250+</h3>
              <p>LeetCode Problems</p>
            </div>
            <div className="stat-card glass-panel">
              <h3>400+</h3>
              <p>CodeChef Problems</p>
            </div>
            <div className="stat-card glass-panel">
              <h3>Full-Stack</h3>
              <p>Web Development</p>
            </div>
            <div className="stat-card glass-panel">
              <h3>Java & React</h3>
              <p>Core Technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
