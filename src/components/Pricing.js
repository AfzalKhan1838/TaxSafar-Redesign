import React from "react";

function Pricing() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">Pricing Plans</h2>

        <div className="grid-3">
          <div className="card">
            <h3>Basic</h3>
            <p>₹499</p>
          </div>

          <div className="card">
            <h3>Pro</h3>
            <p>₹999</p>
          </div>

          <div className="card">
            <h3>Premium</h3>
            <p>₹1999</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;