// src/components/Footer.jsx
import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Left - Logo & Socials */}
        <div>
          <h2 className="text-2xl font-bold text-white">Nexcent</h2>
          <p className="mt-2 text-sm">Copyright © 2020 Nexcent ltd.<br />All rights reserved</p>
          <div className="flex gap-4 mt-4">
            <a href="#"><Facebook className="w-5 h-5" /></a>
            <a href="#"><Twitter className="w-5 h-5" /></a>
            <a href="#"><Instagram className="w-5 h-5" /></a>
            <a href="#"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold">Company</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#">About us</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Testimonials</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold">Support</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#">Help center</a></li>
            <li><a href="#">Terms of service</a></li>
            <li><a href="#">Legal</a></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Status</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold">Stay up to date</h3>
          <div className="mt-3 flex">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full px-4 py-2 rounded-l-md focus:outline-none text-gray-800"
            />
            <button className="bg-green-600 px-4 py-2 rounded-r-md hover:bg-green-700">
              →
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
