import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { assets, menuLinks } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import {motion} from 'motion/react'

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner, axios, setIsOwner } = useAppContext();

  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Unified action handler for navigation / modal / logout
  const handleAction = (action, value) => {
    switch (action) {
      case 'navigate':
        if (value) navigate(value);
        setOpen(false); // close mobile menu
        break;

      case 'showLogin':
        setShowLogin(true);
        setOpen(false);
        break;

      case 'logout':
        logout();
        setOpen(false);
        break;

      default:
        setOpen(false);
        break;
    }
  };

  // Called when the (List cars) button is clicked and user wants to become owner
  const changeRole = async () => {
    // guard: user must be logged in to switch role
    if (!user) {
      toast.error('Please login first.');
      setShowLogin(true);
      return;
    }

    try {
      const { data } = await axios.post('/api/owner/change-role');

      // Expect backend to return something like: { success: true, message: '...', isOwner: true }
      if (data && data.success) {
        // Prefer server-sent isOwner if available
        const newOwnerState = typeof data.isOwner === 'boolean' ? data.isOwner : true;
        setIsOwner(newOwnerState);

        toast.success(data.message || 'Role changed to owner');
        // navigate to owner dashboard immediately like in the video
        navigate('/owner');
        setOpen(false);
      } else {
        toast.error(data?.message || 'Failed to change role');
      }
    } catch (error) {
      // axios error object: try to show server message if present
      const msg = error?.response?.data?.message || error.message || 'Something went wrong';
      toast.error(msg);
    }
  };

  return (
    <motion.div
    initial={{y:-20,opacity:0 }}
    animate={{y:0,opacity:1}}
    transition={{duration:0.5}} >
      {/* Main Navbar */}
      
      <div className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-gray-200 bg-white relative z-20">
        {/* Logo */}
        <Link to="/" onClick={() => handleAction('navigate', '/')}>
          <motion.img  whileHover={{scale:1.05}} src={assets.logo} alt="logo" className="h-8" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex flex-row items-center gap-8">
          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className={`font-medium hover:text-gray-900 transition-colors ${
                location.pathname === link.path ? 'text-gray-900' : ''
              }`}
              onClick={() => handleAction('navigate', link.path)}
            >
              {link.name}
            </Link>
          ))}

          {/* Search bar */}
          <div className="flex items-center text-sm gap-2 border border-gray-300 px-3 py-1.5 rounded-full max-w-56">
            <input
              type="text"
              className="w-full bg-transparent outline-none placeholder-gray-500"
              placeholder="Search products"
            />
            <img src={assets.search_icon} alt="search" className="h-4 w-4" />
          </div>

          {/* Dashboard / Login Buttons */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => (isOwner ? handleAction('navigate', '/owner') : changeRole())}
              className="cursor-pointer font-medium hover:text-gray-900 transition-colors"
            >
              {isOwner ? 'Dashboard' : 'Dashboard'}
            </button>

            <button
              onClick={() => (user ? handleAction('logout') : handleAction('showLogin'))}
              className="cursor-pointer px-8 py-2 bg-orange-500 hover:bg-orange-600 transition-all text-white rounded-lg"
            >
              {user ? 'Logout' : 'Login'}
            </button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button className="lg:hidden cursor-pointer p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
          <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-10 flex flex-col items-center justify-center gap-8 transition-transform duration-300 ease-in-out lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            onClick={() => handleAction('navigate', link.path)}
            className={`text-xl font-medium hover:text-gray-900 transition-colors ${
              location.pathname === link.path ? 'text-gray-900' : 'text-gray-600'
            }`}
          >
            {link.name}
          </Link>
        ))}

        {/* Mobile Search */}
        <div className="flex items-center text-base gap-2 border border-gray-300 px-4 py-2 rounded-full w-4/5 max-w-sm">
          <input
            type="text"
            className="w-full bg-transparent outline-none placeholder-gray-500"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt="search" className="h-5 w-5" />
        </div>

        {/* Mobile actions */}
        <div className="flex flex-col items-center gap-6 mt-4">
          <button
            onClick={() => (isOwner ? handleAction('navigate', '/owner') : changeRole())}
            className="cursor-pointer text-xl font-medium hover:text-gray-900 transition-colors"
          >
            {isOwner ? 'Dashboard' : 'Dashboard'}
          </button>

          <button
            onClick={() => (user ? handleAction('logout') : handleAction('showLogin'))}
            className="cursor-pointer px-10 py-3 bg-orange-500 hover:bg-orange-600 transition-all text-white rounded-lg text-lg"
          >
            {user ? 'Logout' : 'Login'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;
