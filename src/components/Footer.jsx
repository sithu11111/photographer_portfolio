import React from "react";

const Footer = () => {
  return (
    <div>
      <div>
        <p className=" text-center font-body font-bold">Si Thu</p>
      </div>
      <div className="flex flex-wrap mb-7 mx-7 gap-3 justify-evenly">
        <div className="">
          <p className="font-heading text-lg font-semibold my-4">Services</p>
          <p className="font-body ">Web Design</p>
          <p className="font-body ">Responsive Design</p>
          <p className="font-body ">Web Development</p>
          <p className="font-body ">Clean Code</p>
          <p className="font-body ">Maintenance & Support</p>
        </div>
        <div className="">
          <p className="font-heading text-lg font-semibold my-4">Support</p>
          <p className="font-body ">Get Support</p>
          <p className="font-body ">Contact</p>
          <p className="font-body ">Privacy Policy</p>
          <p className="font-body ">Pricing</p>
        </div>
        <div>
        <div className="flex flex-row justify-center mb-5">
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
        </div>
      </div>
      <div className=" font-heading items-center justify-center p-5 flex bg-slate-400">Create By <span className=" font-body text-neutral-100 px-2"> Si Thu</span>| All Right Reserved.</div>
    </div>
  );
};

export default Footer;
