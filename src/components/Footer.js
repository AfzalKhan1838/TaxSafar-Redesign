import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        
        <div>
          <h3>TaxSafar</h3>
          <p>support@taxsafar.com</p>
        </div>

        <div>
          <h3>Services</h3>
          <ul>
            <li>Return Filing</li>
            <li>GST</li>
            <li>Consultancy</li>
          </ul>
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            <li>About</li>
            <li>Blogs</li>
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul>
            <li>Terms</li>
            <li>Privacy</li>
          </ul>
        </div>

      </div>
    </footer>
  );
}

export default Footer;