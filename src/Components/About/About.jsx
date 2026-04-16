import React from "react";
import Card from "../Card/Card";
import mern from "../../assets/mern.png";
import java from "../../assets/java.png";
import dsa from "../../assets/dsa.png";

function About() {
  const cardsData = [
    { title: "WEBSITE DEVELOPER", image: mern },
    { title: "JAVA", image: java },
    { title: "DSA", image: dsa },
  ];

  return (
    <div
      className="w-full  overflow-x-hidden min-h-[100vh] px-4 sm:px-8 md:pl-[30px] pt-[80px] sm:pt-[100px] text-[#e0e1dd] mt-[60px] sm:mt-[100px]"
      id="about"
    >
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10 lg:gap-0 px-4 sm:px-10 md:px-20">
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 flex flex-col">
          {/* Person Info */}
          <div className="flex gap-6 sm:gap-10 items-stretch">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] bg-[#7ad7ea] shadow-[0_0_35px_#7ad7ea] rounded-full"></div>
              <div className="w-1 grow bg-white"></div>
            </div>

            <div className="pb-10">
              <h1 className="text-xl sm:text-2xl font-bold text-[#ff477e]">
                Person Info
              </h1>

              <ul className="text-sm mt-2 space-y-1">
                <li>
                  <span className="text-[#7ad7ea]">Name</span> : DAWOOD SHAHZAD
                </li>
                <li>
                  <span className="text-[#7ad7ea]">Age</span> : 18 YEARS
                </li>
                <li>
                  <span className="text-[#7ad7ea]">Gender</span> : MALE
                </li>
                <li>
                  <span className="text-[#7ad7ea]">Language</span> : PUNJABI,
                  URDU
                </li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="flex gap-6 sm:gap-10 items-stretch">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] bg-[#7ad7ea] shadow-[0_0_35px_#7ad7ea] rounded-full"></div>
              <div className="w-1 grow bg-white"></div>
            </div>

            <div className="pb-10">
              <h1 className="text-xl sm:text-2xl font-bold text-[#ff7096]">
                Education
              </h1>

              <ul className="text-sm mt-2 space-y-1">
                <li>
                  <span className="text-[#7ad7ea]">Degree</span> : Matric
                </li>
                <li>
                  <span className="text-[#7ad7ea]">School</span> : Punjab
                  Grammar High School
                </li>
                <li>
                  <span className="text-[#7ad7ea]">CGPA</span> : 6.2
                </li>
              </ul>
            </div>
          </div>

          {/* Skills */}
          <div className="flex gap-6 sm:gap-10 items-start">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] bg-[#7ad7ea] shadow-[0_0_35px_#7ad7ea] rounded-full"></div>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#ff99ac]">
                Skills
              </h1>

              <ul className="text-sm mt-2 space-y-1">
                <li>Web Developer</li>
                <li>HTML, CSS, JS, React</li>
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[45%] flex flex-col gap-5 justify-center items-center lg:items-end">
          {cardsData.map((card, index) => (
            <Card key={index} title={card.title} image={card.image} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
