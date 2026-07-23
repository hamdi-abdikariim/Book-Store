import { useParams } from "react-router-dom";
import { useContext } from "react";
import { books } from "../../assets/Data/Books";
import { CartContext } from "../Books/CartProvider";

export default function BookDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const book = books.find(
    (item) => item.id === Number(id)
  );
  if (!book) {
    return (
      <h1 className="text-center mt-20 text-2xl font-bold">
        Book Not Found
      </h1>
    );
  }
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <div>
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-[500px] object-cover rounded-2xl shadow"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-text">
            {book.title}
          </h1>
          <p className="text-muted-text mt-3 text-lg">
            By {book.author}
          </p>
          <p className="text-primary text-3xl font-bold mt-6">
            {book.price}
          </p>
          <p className="mt-6 text-gray-600 leading-7">
            {book.description ||
              "Discover this amazing book and improve your knowledge with valuable information and practical ideas."
            }
          </p>
          <button
            onClick={() => addToCart(book)}
            className="mt-8 bg-primary text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition w-fit"
          >
            Add to Cart
          </button>


        </div>

      </div>

    </section>
  )
}