import Image from "next/image";
import Logo from "../../assets/imgs/Logo.svg";
import { FaInstagram } from "react-icons/fa";
import { FiFacebook, FiSend } from "react-icons/fi";
import { CiTwitter } from "react-icons/ci";
import Link from "next/link";
export default function MainFooter() {
  return (
    <div className="bg-[#222222]">
      <div className="my-20 container mx-auto  flex flex-col lg:flex-row gap-12 lg:gap-8 justify-center md:items-center lg:items-start items-start px-4 md:px-0 ">
        {/* Gourmet Bistro */}
        <div className="flex flex-col gap-8 w-full md:max-w-[280px]">
          {/* logo */}
          <div className="flex gap-2 items-center">
            <div className="p-2 bg-[#FF6B35] rounded-xl">
              <Image src={Logo} alt="Logo" className="w-full h-full" />
            </div>
            <h1 className=" text-xl font-bold leading-7 text-[#FFFFFF] ">
              Gourmet Bistro
            </h1>
          </div>
          <p className="text-[#6B7280] font-normal text-[13px] md:text-[16px] leading-7">
            Bringing the art of dining to your table since 2008. Quality
            ingredients, exceptional service.
          </p>
          {/* links */}
          <nav>
            <ul className="flex gap-4">
              <li className="w-10 h-10 p-2.5 group bg-[#FFFFFF0D] flex justify-center items-center rounded-full cursor-pointer hover:translate-y-0.5 duration-500 ease-in-out hover:bg-white ">
                <FaInstagram className="text-white w-5 h-5  group-hover:text-black " />
              </li>
              <li className="w-10 h-10 p-2.5 group bg-[#FFFFFF0D] flex justify-center items-center rounded-full cursor-pointer hover:translate-y-0.5 duration-500 ease-in-out hover:bg-white ">
                <FiFacebook className="text-white w-5 h-5  group-hover:text-black " />
              </li>
              <li className="w-10 h-10 p-2.5 group bg-[#FFFFFF0D] flex justify-center items-center rounded-full cursor-pointer hover:translate-y-0.5 duration-500 ease-in-out hover:bg-white ">
                <CiTwitter className="text-white w-5 h-5  group-hover:text-black " />
              </li>
            </ul>
          </nav>
        </div>
        {/* Quick Links */}
        <div className="flex flex-col gap-8.5 w-full md:max-w-[280px]">
          {/* Title */}
          <h1 className=" text-xl font-bold leading-7 text-[#FFFFFF] ">
            Quick Links
          </h1>

          {/* links */}
          <nav className="flex flex-col gap-4">
            <Link href="#home" className="text-[#6B7280]   hover:text-white ">
              Home
            </Link>

            <Link href="#gallery" className="text-[#6B7280]   hover:text-white ">
              Digital Menu
            </Link>
            <Link href="#story" className="text-[#6B7280]   hover:text-white ">
              Our Story
            </Link>
            <Link
              href="#Reservation"
              className="text-[#6B7280]   hover:text-white "
            >
              Reservations
            </Link>
          </nav>
        </div>
        {/* Opening Hours */}
        <div className="flex flex-col gap-8.5 w-full md:max-w-[280px]">
          {/* Title */}
          <h1 className=" text-xl font-bold leading-7 text-[#FFFFFF] ">
            Opening Hours
          </h1>

          <div className="flex flex-col gap-4">
            <div className="w-full flex justify-between">
              <p className="text-[#6B7280] font-normal text-[13px] md:text-[16px] leading-7">
                Mon - Thu
              </p>
              <p className="text-white font-normal text-[13px] md:text-[16px] leading-7">
                12:00 - 22:00
              </p>
            </div>
            <div className="w-full flex justify-between">
              <p className="text-[#6B7280] font-normal text-[13px] md:text-[16px] leading-7">
                Fri - Sat
              </p>
              <p className="text-white font-normal text-[13px] md:text-[16px] leading-7">
                12:00 - 23:30
              </p>
            </div>
            <div className="w-full flex justify-between">
              <p className="text-[#6B7280] font-normal text-[13px] md:text-[16px] leading-7">
                Sunday
              </p>
              <p className="text-white font-normal text-[13px] md:text-[16px] leading-7">
                11:00 - 21:00
              </p>
            </div>
          </div>
        </div>
        {/* Newsletter */}
        <div className="flex flex-col gap-6 w-full md:max-w-[280px]">
          <h1 className=" text-xl font-bold leading-7 text-[#FFFFFF] ">
            Newsletter
          </h1>
          <p className="text-[#6B7280] font-normal text-[13px] md:text-[16px] leading-7">
            Get the latest recipes and event updates.
          </p>
          {/* input */}
          <div className="flex gap-2">
          <input type="text" placeholder="Your email" className="text-white text-[16px] font-normal leading-[100%] p-3 rounded-xl bg-[#FFFFFF0D] border border-[#FFFFFF1A] w-full"/>
          <button className="bg-[#FF6B35] w-11 h-12 rounded-xl flex justify-center items-center hover:bg-[#e05a2b] cursor-pointer transition-colors duration-300 text-white "><FiSend size={20} /></button>
          </div>
        </div>
      </div>
        <footer className=" container mx-auto px-5 md:px-28  ">
          <div className="flex flex-col w-full lg:flex-row  lg:justify-between  items-center justify-center  border-t  border-[#FFFFFF0D] pt-8 pb-20">
            <div className="">
              <p className="text-[#6B7280] font-normal text-[14px] leading-5 cursor-pointer">© 2024 Gourmet Bistro. All rights reserved.</p>
            </div>
           <div className="flex gap-8">
            <p className="text-[#6B7280] font-normal text-[14px] leading-5 cursor-pointer">Privacy Policy</p>
            <p className="text-[#6B7280] font-normal text-[14px] leading-5 cursor-pointer">Terms of Service</p>
           </div>
          </div>
        </footer>
    </div>
  );
}
