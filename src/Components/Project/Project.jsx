import React from "react";
import Card from "../Project/Card";
import va from "../../assets/va.png";
import AiPowered from "../../assets/AiPowered.png";
import AiChatbot from "../../assets/AiChatbot.png";
import AiText from "../../assets/AiText.png";
import AiBackground from "../../assets/AiBackground.png";
import software from "../../assets/software.png";

function Project() {
  const cardsData = [
    { title: "VIRTUAL ASSISTANT", image: va },
    { title: "AI POWERED FITNESS WEBSIDE", image: AiPowered },
    { title: "AI CHATBOT", image: AiChatbot },
    { title: "AI TEXT TO IMAGES", image: AiText },
    { title: "AI BACKGROUND REMOVAL", image: AiBackground },
    { title: "SOFTWARE ENGINEERING", image: software },
  ];

  return (
    <div
      className="w-full min-h-[100vh] pt-[100px] text-white overflow-hidden"
      id="project"
    >
      {/* Heading */}
      <h1 className="text-center font-bold px-4 leading-snug">
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="text-[#590d22]">2+</span>
          <span className="ml-2">
            <span className="text-[#800f2f]">Y</span>
            <span className="text-[#800f2f]">E</span>
            <span className="text-[#a4133c]">A</span>
            <span className="text-[#a4133c]">R</span>
            <span className="text-[#c9184a]">S</span>
          </span>
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-1 sm:mt-0 sm:inline">
          <span className="sm:ml-2">
            <span className="text-[#c9184a]">E</span>
            <span className="text-[#ff4d6d]">X</span>
            <span className="text-[#ff4d6d]">P</span>
            <span className="text-[#ff758f]">E</span>
            <span className="text-[#ff758f]">R</span>
            <span className="text-[#ff8fa3]">I</span>
            <span className="text-[#ff8fa3]">E</span>
            <span className="text-[#ffb3c1]">N</span>
            <span className="text-[#ffb3c1]">C</span>
            <span className="text-[#ffb3c1]">E</span>
            <span className="text-[#ffb3c1]">D</span>
          </span>
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-1 sm:mt-0 sm:inline">
          <span className="sm:ml-2">
            <span className="text-[#ffccd5]">I</span>
            <span className="text-[#ffccd5]">N</span>
          </span>
          <span className="ml-2">
            <span className="text-[#ffccd5]">P</span>
            <span className="text-[#ffccd5]">R</span>
            <span className="text-[#fff0f3]">O</span>
            <span className="text-[#fff0f3]">J</span>
            <span className="text-[#fff0f3]">E</span>
            <span className="text-[#fff0f3]">C</span>
            <span className="text-[#fff0f3]">T</span>
            <span className="text-[#fff0f3]">S</span>
          </span>
        </div>
      </h1>

      {/* Decorative line */}
      <div className="flex justify-center mt-4 mb-10">
        <div className="h-[2px] w-16 sm:w-24 md:w-32 bg-gradient-to-r from-[#590d22] via-[#ff4d6d] to-[#fff0f3] rounded-full"></div>
      </div>

      {/* Mobile & Tablet - Horizontal Scroll (same as laptop) */}
      <div className="flex flex-row h-[200px] px-[20px] overflow-y-hidden overflow-x-scroll no-scrollbar gap-4 items-center pb-4 lg:hidden">
        {cardsData.map((card, index) => (
          <div
            key={index}
            className="transform transition-all duration-300 hover:scale-105 hover:-translate-y-2"
          >
            <Card title={card.title} image={card.image} />
          </div>
        ))}
      </div>

      {/* Laptop - Original Horizontal Scroll */}
      <div className="hidden lg:flex flex-row h-[300px] px-[100px] overflow-y-hidden overflow-x-scroll no-scrollbar gap-9 items-center pb-4">
        {cardsData.map((card, index) => (
          <div
            key={index}
            className="transform transition-all duration-300 hover:scale-105 hover:-translate-y-2"
          >
            <Card title={card.title} image={card.image} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
