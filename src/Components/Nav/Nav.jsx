import React, { useState } from "react";
import { Link } from "react-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    let tl = gsap.timeline()
    tl.from(".nav h1", {
      y: -100,
      duration: 1,
      opacity: 0,
    });
    tl.from(".nav ul li", {
         y: -100,
      duration: 1,
      opacity: 0, 
      stagger: 0.2 
    })
  }, []);

  return (
    <nav className="nav fixed top-0 left-0 w-full z-50 flex items-center gap-20 text-white px-[20px] sm:px-[30px] py-3 bg-[#1a1d26]">
      <h1 className="font-bold">
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#0077b6] text-[22px] sm:text-[30px]">P</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#0096c7] text-[22px] sm:text-[30px]"> O</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#00b4d8] text-[22px] sm:text-[30px]"> R</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#48cae4] text-[22px] sm:text-[30px]"> T</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#90e0ef] text-[22px] sm:text-[30px]"> F</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#ade8f4] text-[22px] sm:text-[30px]"> O</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#caf0f8] text-[22px] sm:text-[30px]"> L</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#caf0f8] text-[22px] sm:text-[30px]"> I</span>
        </Link>
        <Link to="home" spy={true} smooth={true} duration={500}>
          <span className="text-[#caf0f8] text-[22px] sm:text-[30px]"> O</span>
        </Link>
      </h1>

      <button
        className="md:hidden flex flex-col justify-center items-center gap-[5px] cursor-pointer z-20 ml-auto w-6 h-6 relative"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span
          className={`block w-6 h-[2px] bg-white absolute transition-all duration-500 ease-in-out ${
            menuOpen ? "rotate-45 translate-y-0" : "-translate-y-2"
          }`}
        ></span>
        <span
          className={`block w-6 h-[2px] bg-white absolute transition-all duration-500 ease-in-out ${
            menuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
          }`}
        ></span>
        <span
          className={`block w-6 h-[2px] bg-white absolute transition-all duration-500 ease-in-out ${
            menuOpen ? "-rotate-45 translate-y-0" : "translate-y-2"
          }`}
        ></span>
      </button>

      {/* Desktop Menu */}
      <ul className="hidden md:flex flex-row gap-5 ml-auto">
        <Link
          to="home"
          spy={true}
          smooth={true}
          duration={500}
          activeClass="text-[#48cae4] border-b-2 border-[#48cae4]"
        >
          <li className="cursor-pointer hover:text-[#48cae4]">Home</li>
        </Link>

        <Link
          to="about"
          spy={true}
          smooth={true}
          duration={500}
          activeClass="text-[#48cae4] border-b-2 border-[#48cae4]"
        >
          <li className="cursor-pointer hover:text-[#48cae4]">About</li>
        </Link>

        <Link
          to="project"
          spy={true}
          smooth={true}
          duration={500}
          activeClass="text-[#48cae4] border-b-2 border-[#48cae4]"
        >
          <li className="cursor-pointer hover:text-[#48cae4]">Project</li>
        </Link>

        <Link
          to="contact"
          spy={true}
          smooth={true}
          duration={500}
          activeClass="text-[#48cae4] border-b-2 border-[#48cae4]"
        >
          <li className="cursor-pointer hover:text-[#48cae4]">Contact</li>
        </Link>
      </ul>

      {/* Mobile Dropdown */}
      <ul
        className={`md:hidden absolute top-full left-0 w-full bg-[#1a1d26] flex flex-row gap-4 px-8 py-4 text-white text-[15px] shadow-md transition-all duration-500 ease-in-out overflow-hidden ${
          menuOpen
            ? "opacity-100 max-h-[200px] translate-y-0"
            : "opacity-0 max-h-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <Link
          to="home"
          spy={true}
          smooth={true}
          duration={500}
          onClick={() => setMenuOpen(false)}
        >
          <li className="cursor-pointer hover:text-[#48cae4]">Home</li>
        </Link>

        <Link
          to="about"
          spy={true}
          smooth={true}
          duration={500}
          onClick={() => setMenuOpen(false)}
        >
          <li className="cursor-pointer hover:text-[#48cae4]">About</li>
        </Link>

        <Link
          to="project"
          spy={true}
          smooth={true}
          duration={500}
          onClick={() => setMenuOpen(false)}
        >
          <li className="cursor-pointer hover:text-[#48cae4]">Project</li>
        </Link>

        <Link
          to="contact"
          spy={true}
          smooth={true}
          duration={500}
          onClick={() => setMenuOpen(false)}
        >
          <li className="cursor-pointer hover:text-[#48cae4]">Contact</li>
        </Link>
      </ul>
    </nav>
  );
}

export default Nav;
