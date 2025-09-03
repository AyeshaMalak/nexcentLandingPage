import React from "react";

export default function Community() {
  return (
    <section className="py-16 bg-gray-50 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
        Manage your entire community <br /> in a single system
      </h2>
      <p className="mt-2 text-gray-600">
        Who is Nextcent suitable for?
      </p>

      {/* Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-20">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-lg p-8 hover:shadow-lg transition">
          <img src="/Icon.png" alt="Membership Organisations" className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-xl font-semibold text-gray-800">
            Membership Organisations
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            Our membership management software provides full automation of membership renewals and payments.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-lg p-8 hover:shadow-lg transition">
          <img src="/Icon (1).png" alt="National Associations" className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-xl font-semibold text-gray-800">
            National Associations
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            Our membership management software provides full automation of membership renewals and payments.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-lg p-8 hover:shadow-lg transition">
          <img src="/Icon (2).png" alt="Clubs and Groups" className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-xl font-semibold text-gray-800">
            Clubs And Groups
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            Our membership management software provides full automation of membership renewals and payments.
          </p>
        </div>
      </div>
    </section>
  );
}
