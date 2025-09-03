import React from "react";

export default function Clients() {
  return (
    <section className="py-16 bg-white text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800">Our Clients</h2>
      <p className="mt-2 text-gray-600">
        We have been working with some Fortune 500+ clients
      </p>

      {/* Logos row */}
      <div className="mt-10 flex flex-wrap justify-center items-center gap-12 md:gap-20">
        <img src="/Logo (1).png" alt="Client 1" className="h-10 md:h-12" />
        <img src="/Logo (2).png" alt="Client 2" className="h-10 md:h-12" />
        <img src="/Logo (3).png" alt="Client 3" className="h-10 md:h-12" />
        <img src="/Logo (4).png" alt="Client 4" className="h-10 md:h-12" />
        <img src="/Logo (5).png" alt="Client 5" className="h-10 md:h-12" />
        <img src="/Logo (6).png" alt="Client 6" className="h-10 md:h-12" />
      </div>
    </section>
  );
}
