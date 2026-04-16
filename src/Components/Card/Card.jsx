import React from "react";

function Card({ title, image }) {
  return (
    <div
      className="group flex-shrink-0 w-full max-w-[400px] h-[140px] bg-[rgb(20,26,31)] relative overflow-hidden 
      flex flex-col justify-center items-center rounded-[12px] cursor-pointer 
      transition-all duration-500 
      shadow-[2px_2px_20px_black,0_0_15px_#000000]
      hover:shadow-[0_0_25px_#7ad7ea,0_0_50px_#7ad7ea,2px_2px_20px_#7ad7ea]"
    >
      {/* Title */}
      <h1
        className="z-10 mb-2 text-2xl font-bold
        bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500
        bg-clip-text text-transparent
        transition-all duration-300 delay-100
        group-hover:blur-sm group-hover:opacity-30 px-4 text-center"
      >
        {title}
      </h1>

      {/* Hover Image */}
      <div
        className="absolute bottom-0 w-full h-full bg-[rgb(20,26,31)]
        transform translate-y-full group-hover:translate-y-0
        transition-all duration-500 z-[5]
        flex items-center justify-center"
      >
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300 p-4">
          <img
            src={image}
            alt="preview"
            className="h-[150px] pt-[15px] object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default Card;