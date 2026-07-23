import React from "react";
import { features } from "../../assets/Data/Features";

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-text">
            Why Choose Us
          </h2>
          <p className="text-muted-text mt-4 max-w-2xl mx-auto">
            We provide the best reading experience with quality books,
            affordable prices, secure payments, and excellent customer support.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon; 
            return (
              <div
                key={feature.id}
                className="bg-background rounded-2xl p-8 text-center shadow hover:shadow-xl transition duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-primary text-white flex items-center justify-center">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-text leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}