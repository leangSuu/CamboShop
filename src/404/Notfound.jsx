export default function Notfound() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen  text-white ">
        <div className="w-full h-screen relative ">
          <video 
            autoPlay 
            muted 
            loop 
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source src="Vdo/404Vd0.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Overlay Message */}
          {/* <div className="relative z-10 flex flex-col items-center justify-center h-full bg-black/50">
            <h1 className="text-6xl font-bold">404</h1>
            <p className="text-xl mt-4">NOT FOUND PAGE</p>
          </div> */}
        </div>
      </div>
    </>
  )
}
