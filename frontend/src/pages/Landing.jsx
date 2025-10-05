import React from 'react';
import {Link} from 'react-router-dom'

const Landing = () => {
  return (
    <div className="main-container bg-[url('/bg.png')] text-white bg-cover h-screen">
      <nav className='flex justify-between pt-3 px-10'>
        <div>
          <h3 className='text-3xl font-bold'>Apna Video Call</h3>
        </div>

        <div className='flex gap-5 text-xl font-medium'>
          <button className='cursor-pointer'>
            Join as Guest
          </button>
          <button className='cursor-pointer'>
            Login
          </button>
          <button className='cursor-pointer'>
            Register
          </button>
        </div>
      </nav>

      <div className='container-landing flex justify-around'>
          <div className="left w-[45%] flex items-start justify-center flex-col ">
            <p className='text-6xl font-medium '><span className='text-[#D97500]'>Connect</span> With Your Loved Once</p>
            <br />
            <p className='text-4xl font-medium'>Cove a distance by Apna Video Call</p>
            <br />
            <Link to={'/auth'} className='text-3xl bg-[#D97500] px-2 cursor-pointer rounded py-1.5'>Get started</Link>
          </div>
          <div className="right bg-[url('/mobile.png')] w-[45%] h-[90vh] bg-no-repeat bg-cover"></div>
      </div>
    </div>
  )
}

export default Landing