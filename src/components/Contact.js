import React from "react";

function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>

        <form className="contact-form">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button>Send</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;