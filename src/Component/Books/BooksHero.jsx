import { ArrowRight } from "lucide-react";

export default function BooksHero({title,description,image,button}) {

  return (
    <section className="relative h-[85vh] overflow-hidden">
      <img
        src={image}
        alt="Books"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-900/80"></div>
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 flex items-center justify-center text-center">
        <div className="max-w-3xl">
          <span className="bg-secondary text-white px-5 py-2 rounded-full text-sm">
            Welcome To BookStore
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mt-6 leading-tight">
            {title}
          </h1>
          <p className="text-gray-300 mt-6 text-lg leading-8">
            {description}
          </p>
          <button className="mt-10 bg-primary hover:bg-blue-700 transition text-white px-8 py-4 rounded-lg font-semibold inline-flex items-center gap-2">
            {button}
            <ArrowRight size={20}/> 
          </button>
        </div>
      </div>
    </section>
  );
}