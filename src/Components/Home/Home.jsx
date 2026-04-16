import React from "react";
import men from "../../assets/men.png";
import { TypeAnimation } from "react-type-animation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Home() {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    let tl2 = gsap.timeline();
    let tl3 = gsap.timeline();

    tl1.from(".home-im", {
      y: 50,
      opacity: 0,
      duration: 1,
    });

    tl2.from(".home-name", {
      y: 100,
      opacity: 0,
      duration: 2,
    });

    tl3.from(".home-type", {
      y: 130,
      opacity: 0,
      duration: 3,
    });
  }, []);

  return (
    <div
      className="w-full overflow-x-hidden min-h-[100vh] flex flex-col md:flex-row items-center justify-center pt-[70px] md:pt-[90px] px-6 md:px-0 pb-10 md:pb-0"
      id="home"
    >
      {/* Left Section - Text */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-start items-center order-2 md:order-1">
        <div className="text-center md:text-left md:pl-16">
          <div className="home-im text-white text-[0.75em] md:text-[1em] tracking-widest mb-1">
            I'M
          </div>

          <h1 className="home-name font-bold text-[2em] sm:text-[2.5em] md:text-[2.5em] leading-tight">
            <span>
              <span className="text-[#023e8a]">D</span>
              <span className="text-[#0077b6]">A</span>
              <span className="text-[#0096c7]">W</span>
              <span className="text-[#48cae4]">O</span>
              <span className="text-[#90e0ef]">O</span>
              <span className="text-[#ade8f4]">D</span>
            </span>

            <span className="ml-2">
              <span className="text-[#caf0f8]">S</span>
              <span className="text-[#caf0f8]">H</span>
              <span className="text-[#caf0f8]">A</span>
              <span className="text-[#caf0f8]">H</span>
              <span className="text-[#caf0f8]">Z</span>
              <span className="text-[#caf0f8]">A</span>
              <span className="text-[#caf0f8]">D</span>
            </span>
          </h1>

          <div className="home-type text-white text-[0.85em] sm:text-[1em] md:text-[1em] mt-[10px] tracking-widest">
            <TypeAnimation
              sequence={[
                "WEB DEVELOPER",
                1000,
                "SOFTWARE DEVELOPER",
                1000,
                "EDITOR",
                1000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <div className="flex justify-center md:justify-start">
            <button className="px-[28px] sm:px-[24px] md:px-[30px] py-[10px] text-[0.8em] sm:text-[0.85em] md:text-base bg-[rgb(66,180,205)] border-2 border-[rgb(66,180,205)] rounded-full text-black mt-[25px] hover:bg-transparent hover:text-[rgb(66,180,205)] transition-all duration-500">
              HIRE ME
            </button>
          </div>
        </div>
      </div>

      {/* Right Section - Image */}
      <div className="w-full md:w-1/2 flex justify-center items-center order-1 md:order-2 mb-4 md:mb-0">
        <img
          className="w-[55%] sm:w-[45%] md:w-[65%] lg:w-[50%]"
          style={{ filter: "drop-shadow(2px 2px 20px rgba(116, 201, 225))" }}
          src={men}
          alt="men"
        />
      </div>
    </div>
  );
}

export default Home;
