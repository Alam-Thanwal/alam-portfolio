import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <span>A</span>
          <strong>Alam.</strong>
        </div>

        <p>
          © {new Date().getFullYear()} Alam Thanwal. Built with React.
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;