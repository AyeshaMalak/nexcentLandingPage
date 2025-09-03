import React from "react";

export default function AboutSection() {
  return (
    <section className="px-6 md:px-10 py-10 bg-gray-50">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Illustration Left */}
        <div className="flex-1 flex justify-center">
          <img
            src="/Frame 35.png"
            alt="about illustration"
            className="w-full sm:w-4/5 md:w-2/3 lg:w-[60%] object-contain max-h-[28rem]"
          />
        </div>

        {/* Text Content Right */}
        <div className="flex-1 text-center md:text-left px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
            The unseen of spending three years at Pixelgrade
          </h2>
          <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
            Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis.
            Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar,
            aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
          </p>
          <button className="mt-6 bg-green-600 text-white px-6 py-2 text-sm sm:text-base rounded-md hover:bg-green-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
