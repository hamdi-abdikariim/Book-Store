import React from "react";
import { books } from "../../assets/Data/Books";
export default function FeaturedBooks() {
    return (
        <section className="bg-background py-20">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-text">
                        Featured Books
                    </h2>

                    <p className="text-muted-text mt-3">
                        Discover our most popular books chosen by thousands of readers.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {books.map((book) => (
                        <div
                            key={book.id}
                            className="bg-surface rounded-2xl overflow-hidden shadow hover:shadow-xl transition duration-300"
                        >
                            <img
                                src={book.image}
                                alt={book.title}
                                className="w-full h-72 object-cover"
                            />

                            <div className="p-5">

                                <h3 className="text-xl font-bold text-text">
                                    {book.title}
                                </h3>

                                <p className="text-muted-text mt-2">
                                    {book.author}
                                </p>

                                <div className="flex justify-between items-center mt-5">

                                    <span className="text-primary font-bold text-lg">
                                        {book.price}
                                    </span>

                                    <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                                        Buy Now
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}