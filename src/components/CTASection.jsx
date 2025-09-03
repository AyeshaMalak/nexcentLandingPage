// src/components/CTASection.jsx
import React from "react";

const CTASection = () => {
  return (
    <section className="py-10 bg-gray-200 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-snug">
          Pellentesque suscipit <br /> fringilla libero eu.
        </h2>
        <button className="mt-6 bg-green-600 text-white px-8 py-3 rounded-md font-medium hover:bg-green-700 transition">
          Get a Demo →
        </button>
      </div>
    </section>
  );
};

export default CTASection;
