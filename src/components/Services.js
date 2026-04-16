import React from "react";
import { FaFileInvoice, FaBusinessTime, FaChartLine } from "react-icons/fa";

function Services() {
  return (
    <section id="services" className="section-glass">
      <div className="container">
        
        <h2 className="section-title">Our Services</h2>

        <div className="grid-3">

          {/* CARD 1 */}
          <div className="card">
            <FaFileInvoice size={40} color="#4f46e5" />
            <h3>Income Tax Filing</h3>
            <p>File your taxes quickly and accurately with expert help.</p>
          </div>

          {/* CARD 2 */}
          <div className="card">
            <FaBusinessTime size={40} color="#0ea5e9" />
            <h3>Business Setup</h3>
            <p>Start your company easily with our guided process.</p>
          </div>

          {/* CARD 3 */}
          <div className="card">
            <FaChartLine size={40} color="#22c55e" />
            <h3>GST Services</h3>
            <p>Complete GST registration and compliance support.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;