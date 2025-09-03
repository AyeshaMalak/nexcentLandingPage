import React from "react";

export default function Hero() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-12 md:py-20 bg-gray-50">
      {/* Left Text Content */}
      <div className="flex-1 max-w-xl text-center md:text-left mt-8 md:mt-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Lessons and insights <br className="hidden sm:block" />{" "}
          <span className="text-green-600">from 8 years</span>
        </h1>
        <p className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl max-w-md mx-auto md:mx-0">
          A short description of your product or service goes here.
        </p>
        <button className="mt-6 sm:mt-8 bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-lg shadow-md hover:bg-green-700 transition-all">
          Register
        </button>
      </div>

      {/* Right Illustration */}
      <div className="flex-1 flex justify-center">
        <img
          src="/Illustration.png"
          alt="Hero Illustration"
          className="w-full sm:w-3/4 md:w-[90%] lg:w-[80%] h-auto max-h-[28rem] object-contain"
        />
      </div>
    </section>
  );
}
