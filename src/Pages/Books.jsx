import React from 'react'
import BooksHero from '../Component/Books/BooksHero'
import BookCards from '../Component/Books/BookCards'
import Footer from '../Component/Home/Footer'

export default function Books() {
  return (
    <div>
      <BooksHero   
  title="Discover Amazing Books for Every Reader"
  description="Browse our collection of programming, fiction, finance, and self-development books. Find your next favorite book today."
  button="Explore Books"
  image="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200"
/>

      <BookCards/>
      <Footer/>
    </div>
  )
}
