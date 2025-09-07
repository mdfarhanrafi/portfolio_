import React from "react";
import NavLinks from "./NavLinks";
import { MdFileDownload } from "react-icons/md";

const MainNav = () => {
  return (
    <nav className="w-full pt-14">
      <div className="flex flex-col h-full items-center justify-between">
        <NavLinks containerstyle="flex flex-col gap-6"></NavLinks>
        <div>
          <button className="btn btn-lg btn-tertiary mb-5">
            <div className="flex gap-3 items-center">
              <span>Download CV</span>
              <MdFileDownload className="text-xl" />
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default MainNav;
