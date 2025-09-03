// src/components/BlogCard.jsx
import React from "react";

const BlogCard = ({ image, title, description }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md flex flex-col">
      {/* Image */}
      <img src={image} alt={title} className="w-full h-52 object-cover" />

      {/* Content (no overlap) */}
      <div className="p-5 text-center">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-600 mt-2">{description}</p>
        <a
          href="#"
          className="text-green-600 mt-3 inline-block font-medium hover:underline"
        >
          Readmore →
        </a>
      </div>
    </div>
  );
};

export default BlogCard;
