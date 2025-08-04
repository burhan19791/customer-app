"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "flowbite-react";
import { FaShoppingCart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 w-full z-50 px-8 md:px-16 lg:px-20">
      <div className=" mx-auto">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo */}
          <Link
            href="/"
            className="text-2xl font-bold tracking-widest text-black"
          >
            NØMAD
          </Link>

          {/* Center: Nav links (hidden on mobile) */}
          <div className="hidden md:flex space-x-8 font-medium text-sm text-black">
            <Link href="/shop" className="hover:text-gray-600 transition">
              Shop
            </Link>
            <Link href="/about" className="hover:text-gray-600 transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-gray-600 transition">
              Contact
            </Link>
          </div>

          {/* Right: Cart + Login */}
          <div className="flex items-center space-x-4 gap-2">
            <Link href="/cart" className="relative group">
              <IoCartOutline className="w-5 h-5 text-black group-hover:text-gray-600 transition" />
            </Link>
            <Button
              size="xs"
              className="font-bold py-5 bg-black px-5 cursor-pointer hover:bg-blue-700 focus:ring-transparent"
            >
              Sign Up
            </Button>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-black focus:outline-none"
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 pt-2 space-y-3 text-sm font-medium text-black border-t border-gray-200">
          <Link href="/shop" className="block hover:text-gray-600">
            Shop
          </Link>
          <Link href="/about" className="block hover:text-gray-600">
            About
          </Link>
          <Link href="/contact" className="block hover:text-gray-600">
            Contact
          </Link>
          <Link href="/cart" className="block hover:text-gray-600">
            Cart
          </Link>
          <Link href="/login" className="block hover:text-gray-600">
            Sign In
          </Link>
        </div>
      )}
    </nav>
  );
}
