import React from 'react'
import { MdOutlineRestaurant } from 'react-icons/md'
import { FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <header className='flex items-center justify-between py-4 px-5 lg:px-14  dark:text-white dark:bg-black '>
    {/* logo */ }
    <div className='flex items-center gap-1.5 text-2xl font-bold text-orange-500 '>
      <MdOutlineRestaurant/>
      <span>BiteHub</span>
    </div>

    {/* nav links */}
    <nav className='hidden md:flex space-x-8 font-medium'> 
      <a href="/" className="hover:text-orange-400">Home</a>
      <a href="/" className="hover:text-orange-400">Restaurant</a>
      <a href="/" className="hover:text-orange-400">Food</a>
      <a href="/" className="hover:text-orange-400">Carts</a>
      <a href="/" className="hover:text-orange-400">Service</a>
    </nav>

    {/* Cart & Button */}
    <div className='flex items-center space-x-4'>
      <button className='hidden text-orange-400 text-xl  md:flex '> <FaShoppingCart/></button>
      <Link to="/signup" className='bg-orange-400 hover:bg-orange-600 text-white py-2 px-4 rounded-full text-sm font--medium inline-block text-center'>
        Signup
      </Link>
    </div>

   </header>
  )
}

export default Navbar
