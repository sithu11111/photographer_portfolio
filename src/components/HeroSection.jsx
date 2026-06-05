import React from "react";

const HeroSection = () => {
  return (
    <div className=" mx-7 md:mx-20 mt-20 mb-20 ">
      <div className=" flex justify-between items-center gap-5">
        <div className="flex flex-col ">
          <a href="#">
            <i className="bx bxl-facebook text-2xl"></i>
          </a>
          <a href="#">
            <i className="bx bxl-instagram text-2xl"></i>
          </a>
          <a href="https://github.com/sithu11111">
            <i className="bx bxl-github text-2xl"></i>
          </a>
          <a href="https://www.linkedin.com/in/saw-kyaw-si-thu-2806a128a/">
            <i className="bx bxl-linkedin text-2xl"></i>
          </a>
        </div>
        <div className="hidden lg:inline mx-10 w-[480px]">
          <p className=" font-heading text-3xl">Hello, I'm </p>
          <p className=" font-heading text-6xl font-bold my-2">
            Saw Kyaw Si Thu
          </p>
          <p className=" font-heading text-2xl">Photographer/ Photo Retoucher</p>
          <p className=" font-body font-light mt-5 mb-5">
            A passionate Photographer from Myanmar(Burma).
          </p>
          {/* <p className=" font-body font-light mb-5">
            A Front-End Developer who specializes in JavaScript Technology.
          </p> */}
          <button className=" inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
            <span className=" px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
              Contact Me
            </span>
          </button>
        </div>
        <div>
          <img
            src="../img/mypic1.jpeg"
            alt="mypic1"
            className=" max-h-[500px] rounded-3xl shadow-lg shadow-cyan-500/50"
          />
        </div>
      </div>
      <div className="inline md:hidden mx-10 w-[480px]">
        <p className=" font-heading text-3xl">Hello, I'm </p>
        <p className=" font-heading text-3xl md:text-6xl font-bold my-2">
          Saw Kyaw Si Thu
        </p>
        <p className=" font-heading text-2xl">Web Developer</p>
        <p className=" font-body font-light mt-5">
          A passionate Web developer from Myanmar(Burma).
        </p>
        <p className=" font-body font-light mb-5">
          A Front-End Developer who specializes in JavaScript Technology.
        </p>
        <button className=" inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
          <span className=" px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
            Contact Me
          </span>
        </button>
      </div>
      <hr id="about" className="mt-10"/>
    </div>
  );
};

export default HeroSection;
