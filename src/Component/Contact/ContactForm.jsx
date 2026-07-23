import { useState } from "react";
import { User, Mail, BookText, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const books = [
    "Atomic Habits",
    "The Psychology of Money",
    "Deep Work",
    "Clean Code",
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    book: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.book || !form.message) {
      setError("Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      setSuccess("✅ Your message has been sent successfully!");

      setForm({
        name: "",
        email: "",
        book: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface rounded-2xl shadow-lg p-8 space-y-6"
    >
      <div>
        <h2 className="text-3xl font-bold text-text">
          Send Us a Message
        </h2>

        <p className="text-muted-text mt-2">
          Fill out the form and we'll get back to you as soon as possible.
        </p>
      </div>

      <div>
        <label className="block mb-2 font-medium text-text">
          Full Name
        </label>

        <div className="flex items-center border border-muted-text/30 rounded-xl px-4 bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <User size={18} className="text-gray-500" />

          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium text-text">
          Email Address
        </label>

        <div className="flex items-center border border-muted-text/30 rounded-xl px-4 bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <Mail size={18} className="text-gray-500" />

          <input
            type="email"
            name="email"
            placeholder="example@email.com"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium text-text">
          Select Book
        </label>

        <div className="flex items-center border border-muted-text/30 rounded-xl px-4 bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <BookText size={18} className="text-gray-500" />

          <select
            name="book"
            value={form.book}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-transparent"
          >
            <option value="">Choose a Book</option>

            {books.map((book) => (
              <option key={book} value={book}>
                {book}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium text-text">
          Message
        </label>

        <div className="flex border border-muted-text/30 rounded-xl px-4 py-3 bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <MessageSquare size={18} className="text-gray-500 mt-1" />

          <textarea
            rows="5"
            name="message"
            placeholder="Write your message..."
            value={form.message}
            onChange={handleChange}
            className="w-full ml-3 outline-none resize-none bg-transparent"
          ></textarea>
        </div>
      </div>

      {error && (
        <p className="text-red-500 font-medium">{error}</p>
      )}

      {success && (
        <p className="text-green-600 font-medium">{success}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-secondary transition-all duration-300 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}