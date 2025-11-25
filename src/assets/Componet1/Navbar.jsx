import { useState } from 'react';
import { FaSearch } from "react-icons/fa";

function Navbar() {
    return (
        <div className="w-full bg-amber-300 p-4">
            <nav className="flex justify-between items-center max-w-5xl mx-auto text-white">
                <h1 className="text-xl font-bold">My Profile</h1>

                <ul className="flex justify-center items-center gap-6 ">
                    <li><a href="#" className="hover:text-yellow-400 transition">Home</a></li>
                    <li><a href="#" className="hover:text-yellow-400 transition">Aboute US</a></li>
                    <li><a href="#" className="hover:text-yellow-400 transition">Contact Us</a></li>
                    <li><a href="#" className="hover:text-yellow-400 transition">Inqury</a></li>
                    <li><a href="#" className="hover:text-yellow-400 transition">Login</a></li>
                </ul>
                <input
                    type="text"
                    placeholder="Write code here..."
                />
                <FaSearch />

            </nav>
        </div>
    );
}

export default Navbar;
