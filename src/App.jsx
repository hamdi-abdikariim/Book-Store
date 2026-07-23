import { Route, Routes } from "react-router-dom"
import Contact from './Pages/Contact'
import NavBar from "./Component/Home/NavBar"
import Home from "./Pages/Home"
import Books from "./Pages/Books"
import BookDetails from "./Component/Books/BookDetails"
import Cart from "./Component/Books/Cart"
export default function App() {
  return (
    <>
    <Cart/>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/books/:id" element={<BookDetails />} />


      </Routes>
    </>
  )
}
