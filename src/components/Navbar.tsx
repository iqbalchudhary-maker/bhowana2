import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className="fixed top-4 right-4 flex flex-col gap-3">
      
      <Link
        href="/"
        className="px-5 py-3 bg-green-500 text-white  rounded-full hover:bg-green-600 flex items-center justify-center"
      >
        <img src="/pic.jpg"  className="w-20 h-10" />
      </Link>

      <Link
        href="/about"
        className="px-5 py-3 bg-sky-500 text-black rounded-full hover:bg-sky-600"
      >
        About Page
      </Link>

      <Link
        href="/contact"
        className="px-5 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600"
      >
        Contact Us
      </Link>

    </div>
  )
}

export default Navbar
