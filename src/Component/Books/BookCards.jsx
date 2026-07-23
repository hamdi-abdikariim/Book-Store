import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import {books} from '../../assets/Data/Books'
import { Link } from "react-router-dom";
export default function BooksCard() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [filteredBooks, setFilteredBooks] = useState(books); 

  const categories = [
    "All",
    "Programming",
    "Self Development",
    "Productivity",
    "Finance",
  ];
  useEffect(() => {
    let result = books;

    if (category !== "All") {
      result = result.filter((book) => book.category === category);
    }
    if (search.trim() !== "") {
      result = result.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredBooks(result);
  }, [search, category]);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-center mb-8">
          <div className="flex items-center border rounded-full px-4 py-3 w-full md:w-[500px] bg-white shadow">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)} 
              className="w-full ml-3 outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-6 py-2 rounded-full font-medium transition ${category === item
                ? "bg-primary text-white"
                : "bg-white border hover:bg-primary hover:text-white"
                }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                className="border rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white"
              >
                <Link to={`/books/${book.id}`}>
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-48 object-cover"
                  />
                </Link>                
                <div className="p-4">
                  <span className="text-xs uppercase text-primary font-bold">{book.category}</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1">{book.title}</h3>
                  <p className="text-sm text-gray-500">{book.author}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="font-bold text-gray-950">{book.price}</span>
                    <Link
                      to={`/books/${book.id}`}
                      className="bg-primary text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700 transition"
                    >
                      View Details
                    </Link>                  
                    </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500">
              Book not found "{search}"
            </div>
          )}
        </div>

      </div>
    </section>
  );
}