// import React from "react";

// function Testimonials() {
//   return (
//     <section className="testimonials" data-aos="fade-up">
//       <h2>What Our Clients Say</h2>

//       <div className="cards">
//         <div className="card">
//           <p>"Very easy tax filing experience!"</p>
//           <h4>- Rahul</h4>
//         </div>

//         <div className="card">
//           <p>"Best GST service I found."</p>
//           <h4>- Ayesha</h4>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Testimonials;




import React from "react";

function Testimonials() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>

        <div className="grid-3">
          <div className="card">
            <p>"Very easy experience"</p>
            <b>- Rahul</b>
          </div>

          <div className="card">
            <p>"Best GST service"</p>
            <b>- Ayesha</b>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;