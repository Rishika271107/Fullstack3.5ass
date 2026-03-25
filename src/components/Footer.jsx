import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3>BlogHub</h3>
          <p>Share your stories with the world.</p>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} BlogHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
