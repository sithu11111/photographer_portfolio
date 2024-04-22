import React from "react";

const Projects = () => {
  return (
    <div id="projects" data-aos="fade-down"
    >
      <p className="target:mt-20 font-heading text-3xl text-center font-bold mt-20 mb-20">
        Projects
      </p>
      <div className="flex flex-wrap gap-5 justify-around mb-20 mx-10">
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <a href="#">
            <img
              className=" rounded-t-lg hover:scale-110 duration-300"
              src="../img/pocket.png"
            />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-heading font-bold tracking-tight text-gray-900 dark:text-white">
              Tailwind Theme
              </h5>
            </a>
            <p className="mb-3 font-body text-gray-700 dark:text-gray-400">
              This project builts with Tailwind, flowbite and React.js .
            </p>
            <a
              href="https://timely-yeot-20f848.netlify.app/"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white group rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200"
            >
              Click to see demo
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
          
        </div>
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <a href="#">
            <img
              className=" rounded-t-lg hover:scale-110 duration-300 "
              src="../img/lucille.png"
            />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-heading font-bold tracking-tight text-gray-900 dark:text-white">
              Lucille Music
              </h5>
            </a>
            <p className="mb-3 font-body text-gray-700 dark:text-gray-400">
              This project builts with Tailwind, flowbite and React.js .
            </p>
            <a
              href="https://lucille-music-gallery.netlify.app/"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white group rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200"
            >
              Click to see demo
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
          
        </div>
      </div>
      <hr id="contact" className="mt-0"/>

    </div>
  );
};

export default Projects;
