import React from "react";
import { Link } from "react-router-dom";

import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-text text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <div className="flex items-center gap-2 mb-5">
              <h2 className="text-2xl font-bold">BookStore</h2>
            </div>

            <p className="text-gray-300 leading-7">
              Discover thousands of books from your favorite authors.
              Read, learn, and grow with BookStore.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link to="/" className="hover:text-primary transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/books" className="hover:text-primary transition">
                  Books
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-5">Contact</h3>

            <div className="space-y-4 text-gray-300">

              <div className="flex items-center gap-3">
                <MdEmail size={18} />
                <span>bookstore@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MdPhone size={18} />
                <span>+252 61 000 1133</span>
              </div>

              <div className="flex items-center gap-3">
                <MdLocationOn size={18} />
                <span>Mogadishu, Somalia</span>
              </div>

            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-5">Follow Us</h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary transition"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary transition"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary transition"
              >
                <FaTwitter size={20} />
              </a>

            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400">
          © 2026 BookStore. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}