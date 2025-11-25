import React from "react";

const App = () => {
  return (
    <div className="relative">
      {/* Background Image */}
      <div className="w-full h-screen">
        <img
          src="Mask group.png"
          alt="Background"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      {/* Header Section */}
      <div className="absolute top-5 left-1/2 transform -translate-x-1/2 w-11/12 max-w-6xl flex justify-between items-center z-10">
        {/* Logo */}
        <div className="logo">
          <img src="Group 8 9.png" alt="Logo" className="w-24" />
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-6 text-white">
          <li>
            <a href="#" className="hover:text-orange-500 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 transition">
              About Us
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 transition">
              Shop
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 transition">
              Blog
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-orange-500 transition">
              Contact Us
            </a>
          </li>
        </ul>

        {/* Icons */}
        <div className="flex space-x-4 text-white text-xl">
          <i className="fa-solid fa-magnifying-glass hover:text-orange-500 cursor-pointer transition"></i>
          <i className="fa-solid fa-cart-arrow-down hover:text-orange-500 cursor-pointer transition"></i>
          <i className="fa-regular fa-user hover:text-orange-500 cursor-pointer transition"></i>
        </div>
      </div>

      {/* Hero Section Text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white px-4">
        <p className="mb-4 text-lg md:text-xl">
          Best current fashion trends that are having a moment right now
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Get The Best Product <br /> At Your Home
        </h1>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg transition transform hover:-translate-y-1">
          View More
        </button>
      </div>

      {/* Body Section */}
      <div className="container mx-auto px-4 mt-[40rem] md:mt-[35rem] text-center">
        <div className="body-wrapper">
          {/* Add your content here */}
        </div>
      </div>
    </div>
  );
};

export default App;
