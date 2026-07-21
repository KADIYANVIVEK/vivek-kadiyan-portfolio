import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-white/10 bg-[#0B1220] p-6 transition-all duration-300 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 sm:p-8"
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition-all duration-300 focus:border-blue-500"
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition-all duration-300 focus:border-blue-500"
      />

      <input
        type="text"
        name="subject"
        placeholder="Subject"
        value={formData.subject}
        onChange={handleChange}
        required
        className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition-all duration-300 focus:border-blue-500"
      />

      <textarea
        rows="6"
        name="message"
        placeholder="Write your message..."
        value={formData.message}
        onChange={handleChange}
        required
        className="w-full resize-none rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition-all duration-300 focus:border-blue-500"
      />

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;