import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-center gap-5 p-5 bg-blue-200 text-blue-800 font-bold'>

        <Link href="/">Home page</Link>
        <Link href="/About">About</Link>
        <Link href="/contact">contact</Link>
    </div>
  )
}

export default Navbar