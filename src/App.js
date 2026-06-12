import React, { useState } from 'react';
import './App.css';
import profilePic from './assets/profile.jpeg';

function App() {
  const [activeTab, setActiveTab] = useState('about');

  const projects = [
    { 
      title: "E-Commerce Web App", 
      tech: "React, Node.js", 
      desc: "A responsive e-commerce platform with a fully functional shopping cart and product filtering." 
    },
    { 
      title: "Task Manager Pro", 
      tech: "JavaScript, HTML, CSS", 
      desc: "A minimalist to-do list web application with local storage integration and category tags." 
    },
    { 
      title: "University Portal System", 
      tech: "Python, SQL", 
      desc: "A backend system for managing student enrollment, grades, and faculty schedules." 
    }
  ];

  return (
    <div className="app-container">
      {/* Header section */}
      <header className="app-header">
        <div className="header-logo">Malindu.</div>
        <nav className="header-nav">
          <a href="https://share.google/Syq1ofCwvtP22qdYS" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://share.google/s5rOCpuFcuD2izAd7" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="portfolio-layout">
          
          <div className="profile-section">
            <div className="profile-img-container">
              <img src={profilePic} alt="Malindu Amarakoon" className="profile-img" />
            </div>
            <h1 className="name">Malindu Amarakoon</h1>
            <p className="role">IT Student at Institute of Technology University of Moratuwa</p>
          </div>

          <div className="content-section">
            <div className="tab-buttons">
              <button className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>About Me</button>
              <button className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`} onClick={() => setActiveTab('skills')}>Skills</button>
              <button className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => setActiveTab('projects')}>Projects</button>
              <button className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => setActiveTab('contact')}>Contact</button>
            </div>

            <div className="tab-content">
              {activeTab === 'about' && (
                <div className="fade-in">
                  <p className="paragraph">
                    Hello! I'm an enthusiastic IT student with a strong passion for developing simple, efficient, and user-friendly software solutions. 
                    I enjoy exploring new technologies and continuously learning to improve my problem-solving skills.
                  </p>
                  <p className="paragraph">
                    My goal is to build applications that not only look great but also perform flawlessly under the hood. 
                    I love to create projects that have a meaningful impact.
                  </p>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="fade-in skills-list">
                  <span className="skill-badge">JavaScript</span>
                  <span className="skill-badge">React.js</span>
                  <span className="skill-badge">HTML/CSS</span>
                  <span className="skill-badge">Python</span>
                  <span className="skill-badge">Git & GitHub</span>
                  <span className="skill-badge">SQL</span>
                  <span className="skill-badge">Node.js</span>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="fade-in projects-list">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="project-card">
                      <h3>{proj.title}</h3>
                      <p className="project-tech">{proj.tech}</p>
                      <p className="project-desc">{proj.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="fade-in">
                  <p className="paragraph">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Let's connect!</p>
                  <div className="buttons-container">
                    <a href="https://share.google/Syq1ofCwvtP22qdYS" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Connect on LinkedIn
                    </a>
                    <a href="https://share.google/s5rOCpuFcuD2izAd7" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      View GitHub
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>

      {/* Footer section */}
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Malindu Amarakoon. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
