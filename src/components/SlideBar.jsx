import React from "react";

export default function SlideBar() {
  return (
    
    <div className="w-full">
      <div className="w-full h-[50px] bg-black text-white flex justify-center items-center font-medium">
                <p className="animate-pulse">Because every detail matters when it comes to you.</p>
        </div>
     <div className="w-full flex">
       <div className="w-[70%] h-full">
        <img src="/Banner/b2.png" alt="" className="w-full" />
      </div>
      {/* right text container */}
      <div className="w-[30%] bg-zinc-400/65 font-mono flex justify-center items-center">
        <div className="w-[80%] text-center">
          <div>
            <img src="/Banner/b4.png" alt="" />
          </div>
          <div className="text-white">
            <h3 className="text-xl uppercase font-bold">TOP FASHION BRAND FOR YOUR DAILY AND OCCASION OUTWARE</h3>
          <h1 className="text-xl font-bold">GET UP TO</h1>
          <h1 className="text-5xl font-extrabold text-red-600">50%<p className="text-xl uppercase font-bold">OFF</p></h1>
          </div>
        </div>
      </div>
     </div>
    </div>
  );
}
