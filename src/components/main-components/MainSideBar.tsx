'use client';
import Image from "next/image";
import Logo from "../../assets/imgs/Logo.svg";
import { IoMdMenu } from "react-icons/io";
import { AiOutlineHome } from "react-icons/ai";
import { GiMeal } from "react-icons/gi";
import { BsBook } from "react-icons/bs";
import { FiImage } from "react-icons/fi";
import Link from "next/link";

export default function MainSideBar() {
  const MenuStyle="flex items-center justify-start gap-3 text-2xl font-semibold text-orange-500 cursor-pointer"
  return (
    <div className="drawer drawer-end">
      <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />

      {/* Hamburger button */}
      <div className="drawer-content">
        <label htmlFor="my-drawer-5" className="text-[#FF6B35] text-2xl cursor-pointer">
          <IoMdMenu />
        </label>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-5" className="drawer-overlay"></label>

        <div className="flex flex-col bg-base-200 min-h-full w-8/12 p-6">
          {/* Logo */}
          <div className="flex gap-2 items-center mb-12">
            <div className="p-2 bg-[#FF6B35] rounded-xl">
              <Image src={Logo} alt="Logo" className="w-full h-full" />
            </div>
            <h1 className="text-[18px] font-bold leading-7 text-[#222222]">
              Gourmet Bistro
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-14">
            <Link
              href="#home"
              onClick={() => (document.getElementById("my-drawer-5") as HTMLInputElement).checked = false}
              className={MenuStyle}
            >
              <AiOutlineHome className="text-2xl" />
              <span className="text-lg" >Home</span>
            </Link>

            <Link
              href="#menu"
              onClick={() => (document.getElementById("my-drawer-5") as HTMLInputElement).checked = false}
              className={MenuStyle}
            >
              <GiMeal className="text-2xl" />
              <span className="text-lg">Menu</span>
            </Link>

            <Link
              href="#story"
              onClick={() => (document.getElementById("my-drawer-5") as HTMLInputElement).checked = false}
              className={MenuStyle}
            >
              <BsBook className="text-2xl" />
              <span className="text-lg">Our Story</span>
            </Link>

            <Link
              href="#gallery"
              onClick={() => (document.getElementById("my-drawer-5") as HTMLInputElement).checked = false}
              className={MenuStyle}
            >
              <FiImage className="text-2xl" />
              <span className="text-lg">Gallery</span>
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}