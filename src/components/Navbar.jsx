import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex  bg-slate-700 justify-between text-white py-2">
        <span className='text-2xl font-bold mx-6'>iTask</span>
        <ul className='flex gap-8 mx-6'>
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar
