import React, { useState } from "react";
import { HashLink } from "react-router-hash-link";

const Nav = () => {

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <div>
      <div className=" mx-20 ">
        <nav className=" bg-white fixed  w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
          <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
            <div className=" flex items-center">
              <a href="#">
                <img
                  src=" ../img/mylogo.jpeg"
                  alt="mylogo"
                  className=" h-12 "
                />
              </a>
              <p className=" font-body font-medium text-2xl">Saw Kyaw Si Thu</p>
            </div>
            <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
              <div className="hidden md:flex ">
                <a
                  href="#"
                  className="rounded-lg p-3 mx-3  active:bg-slate-200 focus:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className=" rounded-lg p-3 mx-3  active:bg-slate-200 focus:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  About
                </a>
                <a
                  href="#skills"
                  className="rounded-lg p-3 mx-3  active:bg-slate-200 focus:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Skills
                </a>
                <a
                  href="#services"
                  className="rounded-lg p-3 mx-3  active:bg-slate-200 focus:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Services
                </a>
                <a
                  href="#projects"
                  className="rounded-lg p-3 mx-3  active:bg-slate-200 focus:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-lg p-3 mx-3  active:bg-slate-200 focus:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Contact
                </a>
              </div>

              <button
                onClick={toggleDrawer}
                data-collapse-toggle="navbar-sticky"
                type="button"
                className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden  hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                aria-controls="navbar-sticky"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M1 1h15M1 7h15M1 13h15"
                  />
                </svg>
              </button>
            </div>
            {isDrawerOpen && (
              <div
                className="flex flex-col md:hidden items-center justify-between  w-full "
                id="navbar-sticky"
              >
                <a
                  href="#"
                  className="rounded-lg w-full text-center my-1 py-1 mx-3 active:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="rounded-lg w-full text-center my-1 py-1 mx-3 active:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  About
                </a>
                <a
                  href="#skills"
                  className="rounded-lg w-full text-center my-1 py-1 mx-3 active:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Skills
                </a>
                <a
                  href="#services"
                  className="rounded-lg w-full text-center my-1 py-1 mx-3 active:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Services
                </a>
                <a
                  href="#projects"
                  className="rounded-lg w-full text-center my-1 py-1 mx-3 active:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-lg w-full text-center my-1 py-1 mx-3 active:bg-slate-200 hover:bg-slate-200 font-heading"
                >
                  Contact
                </a>
              </div>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Nav;
