import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contacts = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for form submission would go here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="p-6 lg:p-10 bg-base-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Get in Touch</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information Card */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Contact Information</h2>
              <p className="mb-6 text-base-content/70">
                Have a question or just want to say hi? We'd love to hear from you.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="btn btn-circle btn-outline btn-primary no-animation">
                    <FaPhoneAlt />
                  </div>
                  <span>+1 (555) 000-0000</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="btn btn-circle btn-outline btn-primary no-animation">
                    <FaEnvelope />
                  </div>
                  <span>hello@example.com</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="btn btn-circle btn-outline btn-primary no-animation">
                    <FaMapMarkerAlt />
                  </div>
                  <span>123 React Lane, Web City</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card bg-base-100 border border-base-300 shadow-xl">
            <form onSubmit={handleSubmit} className="card-body">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Name</span>
                </label>
                <input type="text" placeholder="John Doe" className="input input-bordered" required />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input type="email" placeholder="email@example.com" className="input input-bordered" required />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Message</span>
                </label>
                <textarea className="textarea textarea-bordered h-24" placeholder="How can we help?"></textarea>
              </div>

              <div className="form-control mt-6">
                <button className={`btn btn-primary ${submitted ? 'btn-success' : ''}`}>
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;