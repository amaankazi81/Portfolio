// Portfolio.jsx
import React from "react";
import { useState } from "react";
import { ReactTyped } from "react-typed";
import "../CSS/portdash.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import python from "../Images/python.png";
import js from "../Images/js.png";
import java from "../Images/java.png";
import react from "../Images/react.png";
import node from "../Images/nodejs.png";
import express from "../Images/express.png";
import springboot from "../Images/springboot.png";
import sql from "../Images/mysql.png";
import mongo from "../Images/mongo.png";
import firebase from "../Images/firebase.png";
import git from "../Images/git.png";
import html from "../Images/html.png";
import css from "../Images/css.png";
import bts from "../Images/bts.png";
import figma from "../Images/figma.png";
import csharp from "../Images/C#.png";
import angular from "../Images/Angular.png";
import dotnet from "../Images/NET core.png";
import ml from "../Images/machine-learning.png";
import dl from "../Images/deep-learning.png";
import genai from "../Images/artificial-intelligence.png";
import langchain from "../Images/Langchaincorporate--Streamline-Simple-Icons.png";
import rag from "../Images/Rag--Streamline-Carbon.png";
import embedding from "../Images/embedded-system.png";

function Portfolio() {
  const [noDisplay, setNoDisplay] = useState(true);
  const [aboutme, SetAboutme] = useState(false);
  const [skills, setSkills] = useState(false);
  const [experience, setExperience] = useState(false);
  const [projects, setProjects] = useState(false);
  const [achievements, setAchievements] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("languages");

  const handleAboutmeClick = () => {
    SetAboutme(!aboutme);
    if (noDisplay) setNoDisplay(false);
    if (skills) setSkills(false);
    if (experience) setExperience(false);
    if (projects) setProjects(false);
    if (achievements) setAchievements(false);
  };

  const handleSkillsClick = () => {
    setSkills(!skills);
    if (noDisplay) setNoDisplay(false);
    if (aboutme) SetAboutme(false);
    if (experience) setExperience(false);
    if (projects) setProjects(false);
    if (achievements) setAchievements(false);
  };

  const handleExperienceClick = () => {
    setExperience(!experience);
    if (noDisplay) setNoDisplay(false);
    if (aboutme) SetAboutme(false);
    if (skills) setSkills(false);
    if (projects) setProjects(false);
    if (achievements) setAchievements(false);
  };

  const handleProjectsClick = () => {
    setProjects(!projects);
    if (noDisplay) setNoDisplay(false);
    if (aboutme) SetAboutme(false);
    if (skills) setSkills(false);
    if (experience) setExperience(false);
    if (achievements) setAchievements(false);
  };

  const handleAchievementsClick = () => {
    setAchievements(!achievements);
    if (noDisplay) setNoDisplay(false);
    if (aboutme) SetAboutme(false);
    if (skills) setSkills(false);
    if (experience) setExperience(false);
    if (projects) setProjects(false);
  };

  return (
    <>
      <Navbar />
      <div className="portfolio-body">
        <div className="buttons">
          <a href="#about">
            <button onClick={handleAboutmeClick}>
              <h2>About Me</h2>
            </button>
          </a>
          <a href="#skills">
            <button onClick={handleSkillsClick}>
              <h2>Skills</h2>
            </button>
          </a>
          <a href="#experience">
            <button onClick={handleExperienceClick}>
              <h2>Experience</h2>
            </button>
          </a>
          <a href="#projects">
            <button onClick={handleProjectsClick}>
              <h2>Projects</h2>
            </button>
          </a>
          <a href="#achievements">
            <button onClick={handleAchievementsClick}>
              <h2>Achievements</h2>
            </button>
          </a>
        </div>
        <div className="contents">
          {noDisplay && (
            <div className="noDisplay">
              <h2>
                <ReactTyped
                  strings={[
                    "Welcome to my Portfolio!!",
                    "Explore my Portfolio!!",
                  ]}
                  typeSpeed={80}
                />
              </h2>
            </div>
          )}

          {aboutme && (
            <div className="aboutme" id="about">
              <h2>About Me</h2> <hr />
              <p>
                I am a <strong>Computer Science Engineering</strong> graduate
                specialized in{" "}
                <strong>Artificial Intelligence and Machine Learning</strong>,
                currently working as a <strong>Trainee Technology</strong> at{" "}
                <strong>Bajaj Finance</strong>.
              </p>
              <p>
                I have a strong interest in{" "}
                <strong>Full Stack Development</strong> and{" "}
                <strong>AI-driven</strong> solutions, with hands-on experience
                in building web applications using <strong>ASP.NET Core</strong>
                , <strong>Angular</strong>, <strong>Spring Boot</strong>,{" "}
                <strong>React.js</strong>, <strong>Node.js</strong> and{" "}
                <strong>Express</strong>. I also have knowledge of{" "}
                <strong>Machine Learning</strong>,{" "}
                <strong>Deep Learning</strong>, and{" "}
                <strong>Generative AI</strong> technologies, including{" "}
                <strong>LangChain, RAG, and Embeddings</strong>.
              </p>
              <p>
                I enjoy developing scalable applications, exploring new
                technologies, and solving real-world problems through clean and
                efficient code. I am continuously learning and improving my
                technical skills to grow as a <strong>Software Engineer</strong>
                .
              </p>
              <p>
                When I'm not coding, I enjoy exploring tech trends, working on
                side projects, and helping others with their development
                journey. Let’s build something amazing together!
              </p>
              <h3>Education</h3> <hr />
              <h4>
                • PGCP-AC — Advanced Computing (CDAC)
                <br />
                MET IIT, Bandra | February, 2026 – August 2026 | Percentage:
                84.25%
              </h4>
              <h4>
                • Bachelor of Engineering in Computer Science (AI & ML) <br />
                M.H. Saboo Siddik College of Engineering | 2021 - 2025 | CGPA:
                8.11/10
              </h4>
              <h4>
                • Higher Secondary Certificate (Class XII) <br />
                Royal College of Arts, Science and Commerce | 2019 - 2021 |
                Percentage: 74.6%
              </h4>
            </div>
          )}

          {skills && (
            <div className="skills" id="skills">
              <div className="hed">
                <h2>My Technical Skills</h2>
                <p>
                  Technologies and tools I use to build applications and AI
                  solutions.
                </p>
              </div>

              <hr />

              {/* SKILL CATEGORY BUTTONS */}
              <div className="skill-tabs">
                <button
                  className={activeSkillTab === "languages" ? "active" : ""}
                  onClick={() => setActiveSkillTab("languages")}
                >
                  <i className="fas fa-code"></i>
                  Languages
                </button>

                <button
                  className={activeSkillTab === "web" ? "active" : ""}
                  onClick={() => setActiveSkillTab("web")}
                >
                  <i className="fas fa-globe"></i>
                  Web Development
                </button>

                <button
                  className={activeSkillTab === "ai" ? "active" : ""}
                  onClick={() => setActiveSkillTab("ai")}
                >
                  <i className="fas fa-brain"></i>
                  AI / ML / GenAI
                </button>
              </div>

              {/* LANGUAGES */}
              {activeSkillTab === "languages" && (
                <div className="sk-img skill-content" key="languages">
                  <div className="box">
                    <img src={python} alt="Python" />
                    <span>Python</span>
                  </div>

                  <div className="box">
                    <img src={java} alt="Java" />
                    <span>Java</span>
                  </div>

                  <div className="box">
                    <img src={js} alt="JavaScript" />
                    <span>JavaScript</span>
                  </div>

                  <div className="box">
                    {/* <div className="skill-text-icon">C#</div> */}
                    <img src={csharp} alt="C#" />
                    <span>C#</span>
                  </div>

                  <div className="box">
                    <img src={sql} alt="SQL" />
                    <span>SQL</span>
                  </div>
                </div>
              )}

              {/* WEB DEVELOPMENT */}
              {activeSkillTab === "web" && (
                <div className="sk-img skill-content" key="web">
                  <div className="box">
                    <img src={springboot} alt="Spring Boot" />
                    <span>Spring Boot</span>
                  </div>

                  <div className="box">
                    <img src={dotnet} alt="ASP.NET Core" />
                    <span>ASP.NET Core</span>
                  </div>
                  <div className="box">
                    <img src={html} alt="HTML" />
                    <span>HTML5</span>
                  </div>

                  <div className="box">
                    <img src={css} alt="CSS" />
                    <span>CSS3</span>
                  </div>

                  <div className="box">
                    <img src={react} alt="React" />
                    <span>React.js</span>
                  </div>

                  <div className="box">
                    <img src={angular} alt="Angular" />
                    <span>Angular</span>
                  </div>

                  <div className="box">
                    <img src={node} alt="Node.js" />
                    <span>Node.js</span>
                  </div>

                  <div className="box">
                    <img src={express} alt="Express.js" />
                    <span>Express.js</span>
                  </div>


                  <div className="box">
                    <img src={sql} alt="MySQL" />
                    <span>MySQL</span>
                  </div>

                  <div className="box">
                    <img src={mongo} alt="MongoDB" />
                    <span>MongoDB</span>
                  </div>

                  <div className="box">
                    <img src={firebase} alt="Firebase" />
                    <span>Firebase</span>
                  </div>

                  <div className="box">
                    <img src={bts} alt="Bootstrap" />
                    <span>Bootstrap</span>
                  </div>

                  <div className="box">
                    <img src={git} alt="Git" />
                    <span>Git</span>
                  </div>

                  <div className="box">
                    <img src={figma} alt="Figma" />
                    <span>Figma</span>
                  </div>
                </div>
              )}

              {/* AI / ML / GENAI */}
              {activeSkillTab === "ai" && (
                <div className="sk-img skill-content" key="ai">
                  <div className="box">
                    <img src={ml} alt="Machine Learning" />
                    <span>Machine Learning</span>
                  </div>

                  <div className="box">
                    <img src={dl} alt="Deep Learning" />
                    <span>Deep Learning</span>
                  </div>

                  <div className="box">
                    <img src={genai} alt="Generative AI" />
                    <span>Generative AI</span>
                  </div>

                  <div className="box">
                    <img src={langchain} alt="LangChain" />
                    <span>LangChain</span>
                  </div>

                  <div className="box">
                    <img src={rag} alt="RAG" />
                    <span>RAG</span>
                  </div>

                  <div className="box">
                    <img src={embedding} alt="Embedding" />
                    <span>Embeddings</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {experience && (
            <div className="experience" id="experience">
              <h2>Experience</h2> <hr />
              <strong>
                Trainee Technology, Nov 2026 - Present
              </strong> <br /> <br />
              <strong>Bajaj Finance Limited</strong>
              <p>
                • Working on Full-Stack application development using ASP.NET
                Core and Angular.
              </p>
              <p>
                • Strengthening knowledge of Software Development practices,
                application architecture, and problem-solving.
              </p>{" "}
              <p>
                • Collaborating with the team and continuously improving
                technical skills through practical development tasks.
              </p>
              <br />
              <hr />
              <strong>
                Full Stack Web Developer Intern, Sep 2024 - Oct 2024
              </strong>{" "}
              <br /> <br />
              <strong>Unified Mentor</strong>
              <p>
                • Developed and optimized projects including a Gym Management
                System and a Real-time Chat Application.
              </p>
              <p>
                • Enhanced system functionalities to improve user experience and
                overall performance.
              </p>{" "}
              <br />
              <hr />
              <strong>Machine Learning Intern, Sep 2023 - Oct 2023</strong>{" "}
              <br /> <br />
              <strong>Bharat Intern</strong>
              <p>
                • Intern at Bharat Intern gained knowledge and experience in
                Machine Learning Domain.
              </p>
              <p>
                • Developed Projects Like House Price Prediction and Iris Flower
                Classification .
              </p>
            </div>
          )}

          {projects && (
            <div className="projects" id="projects">
              <h2>Projects</h2> <hr />
              <h3>🏥🤖 CareSync AI</h3>
              <p>
                CareSync AI is a full-stack healthcare management platform for
                managing patients, doctors, appointments, medical records,
                prescriptions, and healthcare operations. It provides healthcare
                management features such as patient management, doctor
                management, appointments, prescriptions, medical records,
                billing, analytics, and AI-powered assistance.
              </p>
              <p>
                <strong>Tech Stack:</strong> Next.js, Spring Boot, ASP.NET Core,
                FastAPI and MySQL
              </p>
              <a
                href="https://github.com/amaankazi81/Care-Sync-AI"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Project on GitHub
              </a>{" "}
              <hr />
              <h3>🏥 Health Record Management System</h3>
              <p>
                A digital healthcare platform that securely maps patient records
                to their Aadhaar numbers using Firebase and a custom encryption
                algorithm. The system includes an Android app for patients and a
                web dashboard for hospital admins, featuring OTP login, record
                visualization, disease trend analysis, and hospital
                recommendations.
              </p>
              <p>
                <strong>Tech Stack:</strong> Java (Android), React (Website),
                HTML, CSS, JavaScript, Node.js, Express, Firebase (Firestore,
                Authentication)
              </p>
              <a
                href="https://github.com/amaankazi81/Healthcare-Management-System"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Project on GitHub
              </a>
              <a
                href="https://ieeexplore.ieee.org/document/10882381"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Publication on IEEE Xplore
              </a>{" "}
              <hr />
              <h3>🏋️ Gym Management System</h3>
              <p>
                A full-stack web application for gym owners to manage members,
                send fee reminders, assign diet plans, and download member
                records as CSV. Members can view bills, receive notifications,
                and mark them as read. Includes admin and member dashboards.
              </p>
              <p>
                <strong>Tech Stack:</strong> React, Node.js, Express, Firebase
                Firestore, Firebase Auth
              </p>
              <a
                href="https://github.com/amaankazi81/GYM-Management-System-Website"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Project on GitHub
              </a>{" "}
              <hr />
              <h3>🏃‍♂️ Action Recognition using LSTM & MediaPipe</h3>
              <p>
                A machine learning model that detects and classifies human
                actions like Taichi, Jumping Jacks, and Pushups in real-time.
                Utilizes MediaPipe for landmark extraction and an LSTM model for
                temporal sequence prediction.
              </p>
              <p>
                <strong>Tech Stack:</strong> Python, TensorFlow, MediaPipe,
                Google Colab
              </p>
              <a
                href="https://github.com/amaankazi81/Action-Recognition-using-MediaPipe-Landmarks-and-LSTM"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Project on GitHub
              </a>{" "}
              <hr />
              <h3>🛒 Shopping Mall Management System</h3>
              <p>
                This project is a Shopping Mall Management System built using
                the Spring Boot framework. It is designed to manage various
                operations of a shopping mall, including Details of Shops , Shop
                Owner, Customers, Order of Customers, Items, Mall Admin and
                Employee
              </p>
              <p>
                <strong>Tech Stack:</strong> Java, Spring Boot, MySQL,
                Postman{" "}
              </p>
              <a
                href="https://github.com/amaankazi81/Shopping-Mall-Management-System"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Project on GitHub
              </a>{" "}
              <hr />
              <h3>📝 Task Manager App</h3>
              <p>
                A full-stack Task Management application that enables users to
                securely log in and manage daily tasks. Users can create, view,
                mark as complete, and delete tasks. Built with a clean and
                responsive design for both desktop and mobile users. User
                Authentication with JWT, CRUD Operations for Tasks, Fully
                Responsive UI, Persistent session handling via secure routes.
              </p>
              <p>
                <strong>Tech Stack:</strong> React, React Router, Context API,
                Modern CSS (Flexbox), Node.js, Express.js, JWT Auth, MongoDB.
              </p>
              <a
                href="https://github.com/amaankazi81/Task-Manager-App"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Project on GitHub
              </a>
            </div>
          )}

          {achievements && (
            <div className="achievements" id="achievements">
              <h2>Achievements</h2> <hr />
              <h3>📄 IEEE Research Publication</h3>
              <p>
                I co-authored and published a research paper titled{" "}
                <strong>
                  "Enhancing Healthcare with a Hybrid Mobile and Web-Based
                  Health Record Management System"
                </strong>
                in the prestigious <strong>IEEE Xplore Digital Library</strong>.
                The paper presents a secure and scalable digital health solution
                leveraging Aadhaar verification, Firebase, and custom encryption
                algorithms.
              </p>
              <p>
                This publication was part of my major project at{" "}
                <strong>M.H. Saboo Siddik College of Engineering</strong>,
                completed alongside my teammates{" "}
                <em>Suzaan Khan, Ali Jafri, and Zainab Shirazi</em>, under the
                mentorship of <em>Arshi Khan</em> and project coordinator{" "}
                <em>Tarannum Shaikh</em>.
              </p>
              <a
                href="https://ieeexplore.ieee.org/document/10882381"
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 View Publication on IEEE Xplore
              </a>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Portfolio;
