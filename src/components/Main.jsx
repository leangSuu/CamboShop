import React from 'react'
import { HiForward } from "react-icons/hi2";
import { FaPeopleGroup } from "react-icons/fa6";
import { GiLightBulb } from "react-icons/gi";
import { BiSolidHappyBeaming } from "react-icons/bi";
import { FaUserGraduate } from "react-icons/fa6";

export default function Main() {
  return (
    <>
      <div className="w-full px-7 py-10">
        {/*Explore Now*/}
        <div className='w-full h-[270px] font-mono flex justify-evenly items-center mt-12'>
          <div className='w-[20%] h-full rounded-lg flex justify-center items-center'>
            <div className='w-full text-center'>
              <div className="flex justify-center items-center h-20">
                <FaUserGraduate size={80} className="text-red-500" />
              </div>
              <br />
              <h1 className='text-5xl'>04+</h1>
              <p className='text-md'>YEAR EXPERIENCE</p>
            </div>           
          </div>
          <div className='w-[20%] h-full rounded-lg flex justify-center items-center'>
            <div className='w-full text-center'>
              <div className="flex justify-center items-center h-20">
                <BiSolidHappyBeaming size={80} className="text-green-500" />
              </div>
              <br />
              <h1 className='text-5xl'>109+</h1>
              <p className='text-md'>HAPPY CLIENTS</p>
            </div>
          </div>
          <div className='w-[20%] h-full  rounded-lg flex justify-center items-center'>
            <div className='w-full text-center'>
              <div className="flex justify-center items-center h-20">
                <GiLightBulb size={80} className="text-yellow-400" />
              </div>
              <br />
              <h1 className='text-5xl'>196+</h1>
              <p className='text-md'>POSTIVE FEEDBACKS</p>
            </div>
          </div>
          <div className='w-[20%] h-full rounded-lg flex justify-center items-center'>
            <div className='w-full text-center'>
              <div className="flex justify-center items-center h-20">
                <FaPeopleGroup size={80} className="text-blue-500" />
              </div>
              <br />
              <h1 className='text-5xl'>17+</h1>
              <p className='text-md'>TEAM MEMBERS</p>
            </div>
          </div>
        </div>
         {/* Banner */}
        <div className='w-[95%] h-full flex justify-center items-center self-center mt-16 mx-auto mb-20 gap-32'>
          <div className='w-[44%]'>
            <div className='w-full h-[300px] flex justify-center'>
              <div className='w-[50%] text-center flex justify-evenly items-center bg-slate-400/55'>
                <div className='w-full text-white font-mono text-start'>
                  <div className='p-10'>
                    <p className='text-gray-600'>Weekend Sale</p><br/>
                    <h1 className='text-3xl text-black font-bold'>Men's Fashion</h1>
                    <h5 className='text-xl'>
                      <span className="text-black">Flat</span>{" "}
                      <span className="text-blue-700 font-bold">70% Off</span>
                    </h5>
                    <br/>
                    <p className="text-black flex items-center gap-2 font-bold text-lg hover:text-red-500 hover:cursor-pointer">
                      Shop Now <HiForward/>
                    </p>
                  </div>
                </div>               
              </div>
               <div className='w-[50%] h-full bg-slate-400/55'>
                <img src="/pre/i3.png" alt="" className='w-full h-full object-contain left-0' />
              </div>
            </div>
          </div>

          <div className='w-[45%]'>
            <div className='w-full h-[300px] flex justify-center'>
              <div className='w-[50%] text-center flex justify-evenly items-center bg-stone-500/30'>
                <div className='w-full text-white font-mono text-start '>
                  <div className='p-10'>
                    <p className='text-gray-600'>Fashion Style</p><br/>
                    <h1 className='text-3xl text-black font-bold'>Women's Wear</h1>
                    <h5 className='text-xl'>
                      <span className="text-black">Min.</span>{" "}
                      <span className="text-blue-700 font-bold">35-70% Off</span>
                    </h5>
                    <br/>
                    <p className="text-black flex items-center gap-2 font-bold text-lg hover:text-red-500 hover:cursor-pointer">
                      Shop Now <HiForward/>
                    </p>
                  </div>
                </div>
              </div>
              <div className='w-[50%] h-full  bg-stone-500/30'>
                <img src="/pre/i2.png" alt="" className='w-full h-full object-contain left-0' />
              </div>
            </div>
          </div>

        </div>
        <div className='text-5xl text-red-600 text-center font-mono font-extrabold pt-5 pb-8'><h1>Featured Categories</h1></div>
        {/* Grid container */}
        <div className="w-full h-[300px] grid grid-cols-5 gap-4">
          <div className="bg-zinc-400/40 flex flex-col justify-center items-center rounded-xl p-2">
            {/* Image wrapper */}
            <div className="w-[80%] flex justify-center items-center">
              <img
                src="/clothes/bags.png"
                alt="Hoodie"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Text */}
            <div className="w-full flex justify-center items-center mt-2">
              <p className="text-black font-mono font-bold text-2xl">Bags</p>
            </div>
          </div>

          <div className="bg-zinc-400/40 flex flex-col justify-center items-center rounded-xl p-2">
            {/* Image wrapper */}
            <div className="w-[80%] flex justify-center items-center">
              <img
                src="/clothes/jacket.png"
                alt="Hoodie"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Text */}
            <div className="w-full flex justify-center items-center mt-2">
              <p className="text-black font-mono font-bold text-2xl">Hoodies</p>
            </div>
          </div>

          <div className="bg-zinc-400/40 flex flex-col justify-center items-center rounded-xl p-2">
            {/* Image wrapper */}
            <div className="w-[80%] flex justify-center items-center">
              <img
                src="/clothes/purse.png"
                alt="Hoodie"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Text */}
            <div className="w-full flex justify-center items-center mt-2">
              <p className="text-black font-mono font-bold text-2xl">Purses</p>
            </div>
          </div>

          <div className="bg-zinc-400/40 flex flex-col justify-center items-center rounded-xl p-2">
            {/* Image wrapper */}
            <div className="w-[80%] flex justify-center items-center">
              <img
                src="/clothes/watch.png"
                alt="Hoodie"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Text */}
            <div className="w-full flex justify-center items-center mt-2">
              <p className="text-black font-mono font-bold text-2xl">Watches</p>
            </div>
          </div>

          <div className="bg-zinc-400/40 flex flex-col justify-center items-center rounded-xl p-2">
            {/* Image wrapper */}
            <div className="w-[80%] flex justify-center items-center">
              <img
                src="/clothes/shoe.png"
                alt="Hoodie"
                className="w-full h-auto object-contain"
              />
            </div>
            {/* Text */}
            <div className="w-full flex justify-center items-center mt-2">
              <p className="text-black font-mono font-bold text-2xl">Shoes</p>
            </div>
          </div>
        </div>

      </div>

    </>
  )
}
