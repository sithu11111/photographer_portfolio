import React from "react";

const Services = () => {
  return (
    <div className="mb-20" data-aos="fade-down"
    >
      <p className="target:mt-20 font-heading text-3xl text-center font-bold mt-20 mb-20">
        Services
      </p>
      <div className=" block  md:flex mb-20 mx-10 gap-3 items-center justify-around">
        <div className="mb-5 border-2 border-natural-600 p-5 rounded-2xl  mx-auto max-w-[400px] item-center group ">
          <svg
            className=" mx-auto w-16 border-4 border-neutral-800 rounded-full p-2 mb-5"
            focusable="false"
            aria-hidden="true"
            viewBox="0 0 24 24"
            data-testid="DesignServicesIcon"
          >
            <path d="m16.24 11.51 1.57-1.57-3.75-3.75-1.57 1.57-4.14-4.13c-.78-.78-2.05-.78-2.83 0l-1.9 1.9c-.78.78-.78 2.05 0 2.83l4.13 4.13L3 17.25V21h3.75l4.76-4.76 4.13 4.13c.95.95 2.23.6 2.83 0l1.9-1.9c.78-.78.78-2.05 0-2.83l-4.13-4.13zm-7.06-.44L5.04 6.94l1.89-1.9L8.2 6.31 7.02 7.5l1.41 1.41 1.19-1.19 1.45 1.45-1.89 1.9zm7.88 7.89-4.13-4.13 1.9-1.9 1.45 1.45-1.19 1.19 1.41 1.41 1.19-1.19 1.27 1.27-1.9 1.9zm3.65-11.92c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.47-.47-1.12-.29-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
          </svg>
          <p className="font-heading text-center text-2xl mb-2">Web Design</p>
          <p className="font-body text-sm px-5">
            Plan, create and code websites and web pages with modern and artful
            designs.
          </p>
        </div>
        <div className="mb-5 border-2 border-natural-600 p-5 rounded-2xl  mx-auto max-w-[400px] item-center">
          <svg
            className=" mx-auto w-16 border-4 border-neutral-800 rounded-full p-2 mb-5"
            focusable="false"
            aria-hidden="true"
            viewBox="0 0 24 24"
            data-testid="DevicesIcon"
          >
            <path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"></path>
          </svg>
          <p className="font-heading text-center text-2xl mb-2">Responsive Design
          </p>
          <p className="font-body text-sm px-5">
          Make web pages render well on a variety of devices and window to ensure usability and satisfaction.
          </p>
        </div>
        <div className="mb-5 border-2 border-natural-600 p-5 rounded-2xl  mx-auto max-w-[400px] item-center ">
          <svg
            className=" mx-auto w-16 border-4 border-neutral-800 rounded-full p-2 mb-5"
            focusable="false"
            aria-hidden="true"
            viewBox="0 0 24 24"
            data-testid="WebIcon"
          >
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"></path>
          </svg>
          <p className="font-heading text-center text-2xl mb-2">Web Development</p>
          <p className="font-body text-sm px-5">
          Develop the graphical user interface of a website using JavaScript library React.
          </p>
        </div>
      </div>
      <hr id="projects" className="mt-5 "/>

    </div>
  );
};

export default Services;
