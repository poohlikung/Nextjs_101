import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <nav className='flex gap-4 border-b p-4'>
        <Link href='/'>Home</Link>
        <Link href='/about'>about</Link>
        <Link href='/products'>products</Link>
        <Link href='/contact'>contact</Link>
    
    </nav>
  )
}

export default Navbar