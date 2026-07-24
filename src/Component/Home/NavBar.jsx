import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { BookOpen, Menu, X } from "lucide-react";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-background shadow relative">
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <BookOpen size={28} color="#2563EB" />
          <h2 className="text-primary font-bold text-lg">Book-Store</h2>
        </div>
        <ul className="hidden lg:flex gap-8 text-text font-medium">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/books">Books</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-primary">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden bg-white shadow-md absolute top-full left-0 w-full z-50">
          <ul className="flex flex-col gap-5 p-6 text-text font-medium">
            <li>
              <NavLink onClick={() => setOpen(false)} to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink onClick={() => setOpen(false)} to="/books">
                Books
              </NavLink>
            </li>
            <li>
              <NavLink onClick={() => setOpen(false)} to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>

  );
}