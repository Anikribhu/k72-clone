import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] text-white flex items-center justify-center gap-4 mb-10'>
        <Link className='text-[6.5vw] uppercase border-5 border-white rounded-full px-5 pt-3 '>Projects</Link>
        <Link className='text-[6.5vw] uppercase border-5 border-white rounded-full px-5 pt-3 '>Agency</Link>
    </div>
  )
}

export default HomeBottomText