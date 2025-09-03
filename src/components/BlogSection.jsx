// src/components/BlogSection.jsx
import React from "react";
import BlogCard from "./BlogCard";

const BlogSection = () => {
  const blogs = [
    {
      image: "image 18.png",
      title: "Creating Streamlined Safeguarding Processes with OneRen",
      description:
        "Learn how to safeguard your processes effectively and increase efficiency.",
    },
    {
      image: "/image 19.png",
      title:
        "What are your safeguarding responsibilities and how can you manage them?",
      description:
        "Understand responsibilities better and manage them with ease.",
    },
    {
      image: "/image 20.png",
      title: "Revamping the Membership Model with Triathlon Australia",
      description:
        "Discover how Triathlon Australia revamped their membership model.",
    },
  ];

  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Caring is the new marketing
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
          The Nexcent blog is the best place to read about the latest membership
          insights, trends and more. See who’s joining the community, read about
          how our community are increasing their membership income and lots more.
        </p>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
          {blogs.map((blog, index) => (
            <div key={index}>
              <BlogCard
                image={blog.image}
                title={blog.title}
                description={blog.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
