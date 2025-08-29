import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] text-white pt-8 text-center'>
        <div className='text-[9vw] uppercase leading-[8vw] flex items-center justify-center'>The spark</div>
        <div className='text-[9vw] uppercase leading-[8vw] flex items-center justify-center'>Who <div className=' h-[6.5vw] w-[13vw] mx-3 rounded-[10vw] overflow-hidden'><Video/></div> generates</div>
        <div className='text-[9vw] uppercase leading-[8vw] flex items-center justify-center'>there creativity</div>
    </div>
  )
}

export default HomeHeroText