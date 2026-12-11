
import React from 'react'
import '../CSS/footer.css'

import map from '../Images/map.png'
import contact from '../Images/contact.png'
import gmail from '../Images/gmail.png'
import linkedin from '../Images/linkedin.png'
import github from '../Images/github.png'

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-main">

                {/* ABOUT */}
                <div className="footer-about">
                    <h2>Amaan Kazi</h2>
                    <h4>Full Stack Developer | AI & ML Enthusiast</h4>
                    <p>
                        Passionate about building modern web applications
                        and intelligent AI-powered solutions.
                    </p>
                </div>

                {/* CONTACT */}
                <div className="footer-contact">
                    <h3>Get In Touch</h3>

                    <div className="footer-item">
                        <img src={map} alt="Location" />
                        <span>Mira Road, Maharashtra, India</span>
                    </div>

                    <div className="footer-item">
                        <img src={contact} alt="Phone" />
                        <a href="tel:+919082488629">
                            +91 9082488629
                        </a>
                    </div>

                    <div className="footer-item">
                        <img src={gmail} alt="Email" />
                        <a href="mailto:amaankazi10225@gmail.com">
                            amaankazi10225@gmail.com
                        </a>
                    </div>
                </div>

                {/* SOCIAL LINKS */}
                <div className="footer-social">
                    <h3>Connect With Me</h3>

                    <a
                        href="https://www.linkedin.com/in/amaan-kazi-087a9228b/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                    >
                        <img src={linkedin} alt="LinkedIn" />
                        <span>LinkedIn</span>
                    </a>

                    <a
                        href="https://github.com/amaankazi81"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                    >
                        <img src={github} alt="GitHub" />
                        <span>GitHub</span>
                    </a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Amaan Kazi. All Rights Reserved.</p>
                <p>Designed & Developed with ❤️</p>
            </div>

        </footer>
    )
}

export default Footer
