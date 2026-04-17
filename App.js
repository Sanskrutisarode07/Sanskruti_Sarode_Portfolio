import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaExternalLinkAlt, FaDownload, FaUser, FaLaptopCode, FaMobileAlt, FaChartLine } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const sections = ['home', 'about', 'skills', 'projects','achievements & Certifications' ,'education',  'resume', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.scrollY;
      const section = sections.find((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top < 100;
        }
        return false;
      });
      if (section) setActiveSection(section);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (Demo)');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">Sanskruti Sarode</div>
          <ul className={`nav-menu ${showMobileMenu ? 'active' : ''}`}>
            {sections.map((section) => (
              <li key={section}>
                <a 
                  href={`#${section}`}
                  className={activeSection === section ? 'nav-link active' : 'nav-link'}
                  onClick={() => setShowMobileMenu(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          <div 
            className="hamburger" 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="hero">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Third Year Computer  Engineering Student at PCCOER </span>
          </h1>
          <p className="hero-subtitle">Full Stack Web Developer (MERN) & Full Stack Java Developer</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>
          <div className="about-grid">
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p>I am a third-year Computer Engineering student at Pimpri Chinchwad College of Engineering and Research with a good academic record. I am passionate about coding and enjoy building efficient, user-friendly web applications.

I specialize as a Full Stack Web Developer (MERN) as well as a Full Stack Java Developer. I have hands-on experience in developing real-world projects and continuously strive to improve my technical skills.

I am highly adaptable and possess strong learnability, which enables me to quickly grasp new technologies and apply them effectively. I enjoy solving problems, working in teams, and turning ideas into meaningful digital solutions.</p>
              
            </motion.div>
            
          </div>
        </div>
      </section>

{/* Skills */}
<section id="skills" className="skills">
  <h2 className="skills-title">My Skills</h2>

  <div className="skills-container">
    {[
      "React", "JavaScript", "Node.js", "Express.js",
      "MongoDB", "MySQL", "Java", "HTML", "CSS"
    ].map((skill, index) => (
      <div key={index} className="skill-card">
        {skill}
      </div>
    ))}
  </div>

  {/* CSS */}
  <style>{`
    .skills {
      padding: 80px 60px;
      text-align: center;
      background: white;
    }

    .skills-title {
      font-size: 32px;
      margin-bottom: 40px;
    }

    .skills-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
    }

    .skill-card {
      padding: 15px 25px;
      border-radius: 12px;
      background: #6366f1;
      color: black;
      font-weight: 500;
      transition: 0.3s;
      border: 1px solid rgba(255,255,255,0.1);
    }

    .skill-card:hover {
      transform: translateY(-5px) scale(1.05);
      background: linear-gradient(45deg, #6366f1, #a855f7);
      box-shadow: 0 0 20px rgba(168, 85, 247, 0.6);
    }
  `}</style>
</section>

    {/* Projects */}
<section id="projects" className="projects">
  <h2 className="projects-title">My Projects</h2>

  <div className="projects-container">

    {/* StaySphere */}
    <div className="project-card">
      <h3>StaySphere</h3>
      <p>
        Developed a full-stack accommodation booking web application enabling users 
        to browse stays, view property details, and make bookings.
      </p>

      <ul>
        <li>Responsive UI using React.js, JavaScript, TypeScript</li>
        <li>Secure authentication & REST APIs using Node.js, Express.js</li>
        <li>Database: MongoDB</li>
      </ul>

      <div className="tech">
        React • Node.js • MongoDB • Express
      </div>
    </div>

    {/* TradeFlow */}
    <div className="project-card">
      <h3>TradeFlow</h3>
      <p>
        Built a stock trading web application inspired by Zerodha with stock listings 
        and user dashboards.
      </p>

      <ul>
        <li>Reusable frontend components using React & TypeScript</li>
        <li>Backend APIs using Node.js & Express.js</li>
        <li>Database: MongoDB</li>
      </ul>

      <div className="tech">
        React • Node.js • MongoDB • Express
      </div>
    </div>

  </div>

  {/* CSS */}
  <style>{`
    .projects {
      padding: 80px 60px;
      background: white;
      color: black;
      text-align: center;
    }

    .projects-title {
      font-size: 32px;
      margin-bottom: 40px;
    }

    .projects-container {
      display: flex;
      justify-content: center;
      gap: 30px;
      flex-wrap: wrap;
    }

    .project-card {
      width: 320px;
      padding: 25px;
      border-radius: 15px;
      background: #6366f1;
      text-align: left;
      transition: 0.3s;
      border: 1px solid rgba(255,255,255,0.1);
    }

    .project-card h3 {
      margin-bottom: 10px;
      color: black;
    }

    .project-card p {
      font-size: 14px;
      margin-bottom: 10px;
      color: black;
    }

    .project-card ul {
      padding-left: 18px;
      font-size: 13px;
      margin-bottom: 15px;
      color: black;
    }

    .project-card ul li {
      margin-bottom: 5px;
    }

    .tech {
      font-size: 13px;
      padding: 8px;
      border-radius: 8px;
      background: white;
      text-align: center;
    }

    .project-card:hover {
      transform: translateY(-8px) scale(1.03);
      box-shadow: 0 0 25px rgba(168, 85, 247, 0.6);
    }
  `}</style>
</section>
    {/* Education */}
<section id="education" style={{ padding: "60px 0" }}>
  <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>
    
    <motion.h2 
      style={{ textAlign: "center", fontSize: "2rem", marginBottom: "40px" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Education
    </motion.h2>

    <div 
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px"
      }}
    >
      {[
        {
          title: "SSC",
          score: "84.60%",
          
          icon: "🏫"
        },
        {
          title: "HSC",
          score: "64.17%",
          icon: "📘"
        },
        {
          title: "B.E Computer Engineering",
          score: "CGPA: 7.43",
          desc: "2023 - 2027",
          icon: "🎓"
        }
      ].map((edu, index) => (
        <motion.div
          key={edu.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
          style={{
            background: "#6366f1",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            transition: "0.3s",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-8px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          <div style={{ fontSize: "30px", marginBottom: "10px" }}>
            {edu.icon}
          </div>

          <h3>{edu.title}</h3>

          <h2 style={{ color: "black", margin: "10px 0" }}>
            {edu.score}
          </h2>

          <p>{edu.desc}</p>
        </motion.div>
      ))}
    </div>

  </div>
</section>

     {/* Resume */}
<section id="resume" className="section">
  <div className="container">
    
    <motion.h2 
      className="section-title"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Resume
    </motion.h2>

    <div 
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "20px"
      }}
    >
      
      {/* Download Button */}
      <a 
        href="/resume.pdf"
        download="Sanskruti_Sarode_Resume.pdf"
        style={{
          padding: "12px 20px",
          background: "#00bcd4",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}
      >
        <FaDownload /> Download PDF
      </a>

      {/* View Button */}
      <a 
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: "12px 20px",
          background: "#444",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none"
        }}
      >
        View Online
      </a>

    </div>
  </div>
</section>

      {/* Contact */}
<section id="contact" className="section contact-section">
  <div className="container">
    
    <motion.h2 
      className="section-title"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Contact Me
    </motion.h2>

    {/* Contact Cards */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
        marginBottom: "40px"
      }}
    >
      {[
        {
          title: "Phone",
          value: "9022885904",
          icon: "📞",
          link: "tel:9022885904"
        },
        {
          title: "Email",
          value: "sanskrutisarode07@gmail.com",
          icon: "📧",
          link: "mailto:sanskrutisarode07@gmail.com"
        },
        {
          title: "LinkedIn",
          value: "View Profile",
          icon: "💼",
          link: "https://www.linkedin.com/in/sanskruti-sarode-970742319"
        },
        {
          title: "GitHub",
          value: "View Projects",
          icon: "💻",
          link: "https://github.com/Sanskrutisarode07"
        }
      ].map((item, index) => (
        <motion.a
          key={item.title}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
          style={{
            background: "#111",
            padding: "20px",
            borderRadius: "15px",
            textDecoration: "none",
            color: "#fff",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            transition: "0.3s",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-6px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>
            {item.icon}
          </div>
          <h3>{item.title}</h3>
          <p style={{ color: "#00bcd4", marginTop: "5px" }}>
            {item.value}
          </p>
        </motion.a>
      ))}
    </div>

   

  </div>
</section>



{/* Achievements & Certifications */}
<section id="achievements & Certifications" style={{ padding: "60px 0" }}>
  <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>

    <motion.h2
      style={{ textAlign: "center", fontSize: "2rem", marginBottom: "40px" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Achievements & Certifications
    </motion.h2>

    {/* Achievements */}
    <h3 style={{ marginBottom: "20px" }}>🏆 Achievements</h3>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
        marginBottom: "40px"
      }}
    >
      {[
        "Solved 100+ DSA problems on LeetCode",
        "Achieved 5★ rating in problem solving on HackerRank",
        "Awarded for best English speaker in group discussion",
        "Selected for Internal Smart India Hackathon"
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
          style={{
            background: "#6366f1",
            padding: "20px",
            borderRadius: "12px",
            color: "black",
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            transition: "0.3s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-6px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          {item}
        </motion.div>
      ))}
    </div>

    {/* Certifications */}
    <h3 style={{ marginBottom: "20px" }}>📜 Certifications</h3>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
      }}
    >
      {[
        "Full Stack Web Development (MERN) - Apna College",
        "Data Structures & Algorithm (Java)- Apna College",
        "Database Programming with MySQL - Oracle Academy",
        "Cloud Computing Foundation - AWS Academy"
      ].map((cert, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
          style={{
            background: "#6366f1",
            padding: "20px",
            borderRadius: "12px",
            color: "black",
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            transition: "0.3s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-6px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          {cert}
        </motion.div>
      ))}
    </div>

  </div>
</section>




      {/* Footer */}
      <footer>
        <div className="container">
          <p>© 2026 Sanskruti Sarode All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;








