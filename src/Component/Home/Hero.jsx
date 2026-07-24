import React from 'react'

export default function Hero() {
  return (
    <section className="bg-background min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

          <div>
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-medium mb-5">
              📚 Welcome to BookStore
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text leading-tight">
              Find Your
              <span className="text-primary"> Favorite </span>
              Books
            </h1>

            <p className="text-muted-text text-lg mt-6 leading-8 max-w-lg">
              Discover a wide collection of books and find your next favorite
              read easily, all in one place. Explore thousands of titles from
              different categories.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-primary text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Browse Books
              </button>
              
              <button className="border-2 border-primary text-primary px-7 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
                Get Started
              </button>
            </div>
            <div className="flex gap-10 mt-12">
              <div>
                <h2 className="text-2xl font-bold text-text">10K+</h2>
                <p className="text-muted-text">Books</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text">5K+</h2>
                <p className="text-muted-text">Readers</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text">500+</h2>
                <p className="text-muted-text">Authors</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=700"
              alt="Books"
              className="w-full max-w-lg rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
