import React from "react";

export default function ContactHero({
  title,
  description,
  button,
}) {
  return (
  <section
  className="
  relative 
  overflow-hidden 
  min-h-[600px]
  flex 
  items-center
  bg-cover
  bg-center
  bg-[url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85')]
  "
>
  <div className="absolute inset-0 bg-black/40"></div>
  <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
  <div className="relative max-w-6xl mx-auto px-6 text-center">
    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
      {title}
    </h1>
    <p className="text-gray-200 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
      {description}
    </p>
    <button
      className="
      mt-10
      bg-secondary
      text-white
      px-10
      py-4
      rounded-full
      font-semibold
      shadow-lg
      hover:scale-105
      hover:bg-orange-500
      transition-all
      duration-300
      "
    >
      {button}
    </button>
  </div>
</section>
  );
}