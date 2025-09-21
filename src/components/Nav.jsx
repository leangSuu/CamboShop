import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { MdAccountCircle } from "react-icons/md";
import { GrShop } from "react-icons/gr";
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";

export default function Nav() {
    const [menu, setMenu] = useState(false)
    return (
        <>
            <nav className="w-full h-[70px] xl:flex hidden ">
                <div className="w-[15%] h-full px-10">
                    <img src="logo/logoFont.png" alt="" className="w-40 h-full" />
                </div>
                <div className="w-[70%] h-full ">
                    <ul className="flex justify-evenly items-center h-full text-xl font-medium text-red-600">
                        <li className="cursor-pointer hover:text-red-500">
                            <Link to={'/'}>Home</Link>
                        </li>
                        <li className="cursor-pointer hover:text-red-500">
                            <Link to={"/shop"}>Shop</Link>
                        </li>
                        <li className="cursor-pointer hover:text-red-500">
                            <Link to={'/blog'}>Blog</Link>
                        </li>
                        <li className="relative cursor-pointer">
                            <Link
                                to={"/about"}
                                className="hover:text-red-500 transition-colors duration-300 after:content-[''] after:block after:w-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full">
                                    About
                            </Link>
                        </li>
                        <li className="relative cursor-pointer">
                            <Link
                                to={"/features"}
                                className="hover:text-red-500 transition-colors duration-300 after:content-[''] after:block after:w-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full">
                                    Features
                            </Link>
                        </li>
                        <li className="relative cursor-pointer">
                            <Link
                                to={"/contact"}
                                className="hover:text-red-500 transition-colors duration-300 after:content-[''] after:block after:w-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full">
                                    Contact Us
                            </Link>
                        </li>
                        <li className="relative cursor-pointer">
                            <Link
                                to={"/pages"}
                                className="hover:text-red-500 transition-colors duration-300 after:content-[''] after:block after:w-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full">
                                    Pages
                            </Link>
                        </li>
                    </ul>
                </div>
                <div className="w-[15%] h-full flex items-center text-3xl justify-evenly">
                    <MdAccountCircle />
                    <GrShop />

                </div>
            </nav>

            {/* ---------- for mobile --------------- */}
            <nav className="lg:hidden w-full h-[70px] shadow-md flex">
                <div className="w-[50%] px-4 py-2">
                    <img src="logo/logo.png" alt="" className="h-full" />
                </div>
                <div className="w-[50%] flex justify-end px-5 items-center text-3xl">
                    <div onClick={() => setMenu(!menu)}>
                        {menu ? <IoMdClose /> : <FiMenu />}
                    </div>

                </div>
                <div
                    className={`h-[100vh] z-50 bg-white shadow-md fixed top-0 left-0 transition-all duration-300 overflow-hidden ${menu ? "w-[50%]" : "w-0"}`}>
                    <ul className="p-6 space-y-4 text-lg font-medium text-red-600">
                        <li className="hover:text-red-500"><Link to={'/'}>Home</Link></li>
                        <li className="hover:text-red-500"><Link to={'/shop'}>Shop</Link></li>
                        <li className="hover:text-red-500"><Link to={'/blog'}>Blog</Link></li>
                        <li className="hover:text-red-500"><Link to={'/about'}>About</Link></li>
                        <li className="hover:text-red-500"><Link to={'/features'}>Features</Link></li>
                        <li className="hover:text-red-500"><Link to={'/contact'}>Contact Us</Link></li>
                        <li className="hover:text-red-500"><Link to={'/pages'}>Pages</Link></li>
                    </ul>
                </div>

                <div className={`h-[100vh] z-50  fixed top-0 right-0 transition-all duration-300 ${menu ? 'w-[50%]' : 'w-0'}`} onClick={() => setMenu(!menu)}>

                </div>
            </nav>
            
        </>
    )
}
