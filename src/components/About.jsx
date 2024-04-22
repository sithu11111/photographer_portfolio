import React from "react";

const About = () => {
  return (
    <div data-aos="fade-down" 
    >
      <p className=" target:mt-20 font-heading text-3xl text-center font-bold mb-20">
        About Me
      </p>
      <div className="block md:flex mb-20 ">
        <div className=" mx-7 md:mx-20 ">
          <img
            src="../img/mypic2.jpeg"
            alt="mypic2"
            className=" max-h-[500px] rounded-2xl"
          />
        </div>
        <div className=" mx-7 mt-10 md:mt-0">
          <p className=" font-body text-lg mb-10">
            A Front-End Developer who specializes in JavaScript Technology.
          </p>
          <p className=" font-body">
            Stack: HTML5, CSS3, Tailwind, JavaScript, React .
          </p>
          <p className=" font-body">Tools & Methods: Git & GitHub.</p>
          <p className=" font-body mb-6">
            Professional: Remote Pair Programming, Teamwork, Mentoring,
            Problem-solving, Time Management, Creativity, Collaboration.
          </p>
          <button className=" inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
            <span className=" px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
              Download CV
            </span>
          </button>
        </div>
      </div>
      <hr id="skills" className="mt-5 mb-20"/>

    </div>
  );
};

export default About;
