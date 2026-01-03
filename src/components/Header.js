import {FaGithub, FaLinkedin, FaEnvelope, FaPhone} from 'react-icons/fa'

const Header = () => (
  <header className="header">
    <h1>Venkata Ramakrishna Palaparthi</h1>
    <p>Full Stack Developer | Blockchain Enthusiast</p>

    <div className="icons">
      <a href="mailto:ramakrishnapalaparthi627@gmail.com">
        <FaEnvelope />
      </a>
      <a href="tel:8179543406">
        <FaPhone />
      </a>
      <a
        href="https://github.com/ramakrishna4769"
        target="_blank"
        rel="noreferrer"
      >
        <FaGithub />
      </a>
      <a
        href="https://www.linkedin.com/in/venkata-ramakrishna-palaparthi-766b5a293"
        target="_blank"
        rel="noreferrer"
      >
        <FaLinkedin />
      </a>
    </div>
  </header>
)

export default Header
