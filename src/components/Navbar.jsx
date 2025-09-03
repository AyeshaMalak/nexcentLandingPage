import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
            {/* Logo */}
            <div className="flex items-center">
                <a href="#home">
                    <img
                        src="/Logo.png"
                        alt="Logo"
                        className="h-5 sm:h-6 md:h-7 lg:h-8 w-auto"
                    />
                </a>
            </div>



            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
                <li><a href="#home" className="hover:text-green-600">Home</a></li>
                <li><a href="#services" className="hover:text-green-600">Services</a></li>
                <li><a href="#features" className="hover:text-green-600">Features</a></li>
                <li><a href="#about" className="hover:text-green-600">About</a></li>
                <li><a href="#testimonials" className="hover:text-green-600">Testimonials</a></li>
                <li><a href="#faq" className="hover:text-green-600">FAQ</a></li>
            </ul>

            {/* Buttons (Desktop) */}
            <div className="hidden md:flex space-x-3">
                <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                    Login
                </button>
                <button className="border border-green-600 text-green-600 px-4 py-2 rounded-md hover:bg-green-600 hover:text-white">
                    Signup
                </button>
            </div>

            {/* Mobile Menu Button */}
            <button
                className="md:hidden text-gray-700"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden">
                    <ul className="flex flex-col items-center space-y-4 py-6 text-gray-700 font-medium">
                        <li><a href="#home" className="hover:text-green-600">Home</a></li>
                        <li><a href="#services" className="hover:text-green-600">Services</a></li>
                        <li><a href="#features" className="hover:text-green-600">Features</a></li>
                        <li><a href="#about" className="hover:text-green-600">About</a></li>
                        <li><a href="#testimonials" className="hover:text-green-600">Testimonials</a></li>
                        <li><a href="#faq" className="hover:text-green-600">FAQ</a></li>
                        <div className="flex space-x-3 mt-4">
                            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                                Login
                            </button>
                            <button className="border border-green-600 text-green-600 px-4 py-2 rounded-md hover:bg-green-600 hover:text-white">
                                Signup
                            </button>
                        </div>
                    </ul>
                </div>
            )}
        </nav>
    );
}
