import { useState } from "react";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Enquiry submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
  }

  return (
    <div className="Contacts container-fluid">
      <div className="Head">
        <h2 className="fw-bold text-success">Contact Vedanya Ayurved</h2>
        <p>We are here to assist you with product inquiries, bulk orders & partnership</p>

        <div className="Details row g-4 justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card h-100 p-3">
              <h3>Get in Touch - Vedanya Ayurvedic</h3>
              
              <div className="contactdetails">
                <h4>Contact Details</h4>
                <p>+91 98971 00000</p>
                <p>ojaswatayurved@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-5">
            <div className="card h-100 p-3">
              <h2>Send Enquiry</h2>
              {submitted && (
                <p className="text-success">Thanks! We'll get back to you soon.</p>
              )}
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  className="form-control mb-2"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  className="form-control mb-2"
                  placeholder="Email Address (Optional)"
                  value={formData.email}
                  onChange={handleChange}
                />
                <input
                  type="tel"
                  name="phone"
                  className="form-control mb-2"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="message"
                  className="form-control mb-2"
                  placeholder="Your Message *"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <button type="submit" className="btn btn-success">
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
