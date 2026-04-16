import React, { useState } from "react";
import contact from "../../assets/contact.png";

function Contact() {
  const [formData, setFormData] = useState({
    username: "",
    Email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      alert(data.message);

      setFormData({ username: "", Email: "", message: "" });
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div
      id="contact"
      className="min-h-screen flex items-center justify-center scroll-mt-20 px-4"
    >
      {/* MAIN WRAPPER */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
        {/* LEFT IMAGE */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-slate-900 p-6">
          <img
            src={contact}
            alt="contact"
            className="w-60 md:w-72 object-contain"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 bg-slate-900/80 backdrop-blur-xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-white text-center mb-6">
            Contact Me
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              className="w-full px-4 py-3 rounded-lg bg-slate-800/60 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition"
              name="username"
              placeholder="Your Name"
              value={formData.username}
              onChange={handleChange}
              required
            />

            <input
              className="w-full px-4 py-3 rounded-lg bg-slate-800/60 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition"
              name="Email"
              type="email"
              placeholder="Your Email"
              value={formData.Email}
              onChange={handleChange}
              required
            />

            <textarea
              className="w-full px-4 py-3 rounded-lg bg-slate-800/60 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition resize-none h-28"
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="mt-2 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold tracking-wide hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300"
            >
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
