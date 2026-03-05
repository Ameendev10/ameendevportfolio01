import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const sendEmail = (e) => {
    e.preventDefault();

    // Validation
    if (!form.name || !form.email || !form.subject || !form.message || !isValidEmail(form.email)) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("loading");

    emailjs
      .send(
        "service_kuk06xa",    // Replace with your EmailJS service ID
        "template_z1axgv4",   // Replace with your EmailJS template ID
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        "277bO1AV-WDyrLakt"     // Replace with your EmailJS public key
      )
      .then(
        () => {
          setStatus("success");
          setForm({ name: "", email: "", subject: "", message: "" });
          setTimeout(() => setStatus("idle"), 3000);
        },
        () => {
          setStatus("error");
          setTimeout(() => setStatus("idle"), 3000);
        }
      );
  };

  return (
    <section id="contact" className="relative bg-gray-50 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start md:items-center">

        {/* LEFT INFO */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 relative z-10"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Let’s Discuss Your Project
          </h2>

          <p className="text-sm sm:text-base text-gray-600">
            Fill out the form or reach out directly. I’ll respond as soon as possible.
          </p>

          <div className="space-y-4 sm:space-y-6">
            {[
              { icon: FaEnvelope, label: "Email", value: "ameendev1005@gmail.com" },
              { icon: FaPhoneAlt, label: "Phone", value: "+234 810 117 6414" },
              { icon: FaMapMarkerAlt, label: "Location", value: "Nigeria" },
            ].map((item, idx) => (
              <div className="flex items-center gap-4" key={idx}>
                <div className="bg-emerald-50 p-3 sm:p-4 rounded-xl text-emerald-600">
                  <item.icon size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{item.label}</h4>
                  <p className="text-gray-600">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={sendEmail}
          className="bg-white p-8 rounded-2xl shadow-xl relative z-10 space-y-6"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full p-3 sm:p-4 text-sm sm:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full p-3 sm:p-4 text-sm sm:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
          />
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full p-3 sm:p-4 text-sm sm:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            placeholder="Your Message"
            className="w-full p-3 sm:p-4 text-sm sm:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
          ></textarea>

          {/* BUTTON WITH STATES */}
          <button
            type="submit"
            disabled={status === "loading"}
            className={`w-full px-5 py-3 sm:px-6 sm:py-4 text-sm sm:text-base rounded-xl font-medium transition transform hover:-translate-y-1 ${status === "idle"
              ? "bg-emerald-600 text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-400"
              : status === "loading"
                ? "bg-gray-400 text-white cursor-not-allowed"
                : status === "success"
                  ? "bg-emerald-500 text-white cursor-default"
                  : "bg-red-500 text-white cursor-default"
              }`}
          >
            {status === "idle"
              ? "Send Message 🚀"
              : status === "loading"
                ? "Sending..."
                : status === "success"
                  ? "Message Sent ✅"
                  : "Error! Fill all fields ✖"}
          </button>
        </motion.form>

        {/* BACKGROUND GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-50 to-transparent rounded-3xl pointer-events-none"></div>
      </div>
    </section>
  );
};

export default Contact;
