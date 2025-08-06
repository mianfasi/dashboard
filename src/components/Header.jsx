import React from "react";
import { FaRegBell } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";

const Header = () => {
  return (
    <div className="flex md:flex-row flex-col gap-4 items-end-safe md:items-center  md:justify-between px-4 py-4 border-b-[#4D7399] border ">
      <div>
        <h2 className="text-black font-bold text-xl">Test Task</h2>
      </div>
      <div className="flex items-center gap-x-4">
        <div className="flex bg-[#E8EDF2] max-w-[300px] py-2 px-2 rounded-full">
          <CiSearch className=" text-black"  />
          <input
            className="outline-none border-none"
            nam="search"
            id="search"
            type="search"
          />
        </div>
        <FaRegBell className="bg-[#E8EDF2] h-4 w-4 rounded-full" />

        <span>Avatar</span>
      </div>
    </div>
  );
};

export default Header;
