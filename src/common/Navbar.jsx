import React, { useState } from 'react';
import { FaPalette, FaTimes, FaBars, FaUber } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { FaShoppingCart,FaUser } from 'react-icons/fa';


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo with Icon */}
          <div className="flex items-center space-x-2">
            <FaPalette className="text-2xl text-purple-600" />
            <span className="text-2xl font-bold text-gray-800">ArtistHub</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <NavLink to='/' className="text-gray-600 hover:text-purple-600 font-medium">Home</NavLink>
            
            <NavLink to='/gallery' className="text-gray-600 hover:text-purple-600 font-medium">Gallery</NavLink>
            
            <NavLink to='/cart' className="text-gray-600 hover:text-purple-600 font-medium">    
                <FaShoppingCart className="text-gray-600 hover:text-blue-500 text-xl" />
            </NavLink>
            <NavLink to='profile' className="text-gray-600 hover:text-purple-600 font-medium">
                <FaUser className="text-gray-600 hover:text-blue-500 text-xl" />
            </NavLink>  
            
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium">
             <NavLink to='/login'> Login</NavLink>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-purple-600 focus:outline-none"
            >
              {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3 items-center">
              <a href="#" className="text-gray-600 hover:text-purple-600 font-medium py-2">Artists</a>
              <a href="#" className="text-gray-600 hover:text-purple-600 font-medium py-2">Gallery</a>
              <a href="#" className="text-gray-600 hover:text-purple-600 font-medium py-2">Events</a>
              <a href="#" className="text-gray-600 hover:text-purple-600 font-medium py-2">About</a>
             <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium mt-2 w-full">
                Login
              </button>
              
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;