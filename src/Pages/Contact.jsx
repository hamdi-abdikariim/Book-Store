import React from 'react'
import NavBar from '../Component/Home/NavBar'
import ContactHero from '../Component/Contact/ContectHero'
import ContactForm from '../Component/Contact/ContactForm'
import Footer from '../Component/Home/Footer'

export default function Contact() {
  return (
    <div>
      <ContactHero  title= "Contact Our Book Store"description= "Have questions about our books or services? We'd love to hear from you."
  button= "Get In Touch"/>
  <ContactForm/>
  <Footer/>
    </div>
  )
}
