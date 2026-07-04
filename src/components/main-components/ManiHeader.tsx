import Image from "next/image";
import Logo from "../../assets/imgs/Logo.svg";
import Link from "next/link";
import MainSideBar from "./MainSideBar";
export default function MainHeader() {
  const navLinkClass =
    " text-[#6B7280] font-medium leading-6 text-[16px] hover:text-[#FF6B35] transition-colors duration-300 ";
  return (
    <div className="w-full bg-white/80  sticky top-0 z-10 px-2.5">
      <div className="container mx-auto flex justify-between items-center py-4 w-full h-20  ">
        {/* Title & Logo */}
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-[#FF6B35] rounded-xl">
            <Image src={Logo} alt="Logo" className="w-full h-full" />
          </div>
          <h1 className=" text-xl font-bold leading-7 text-[#222222] ">
            Gourmet Bistro
          </h1>
        </div>
        {/* sideBar */}
        <div className="flex lg:hidden">
          <MainSideBar />
        </div>
        {/* nav */}
        <nav className=" gap-4 hidden lg:flex px-4 ">
          <Link href="#home" className={navLinkClass}>
            Home
          </Link>
          <Link href="#gallery" className={navLinkClass}>
            Menu
          </Link>
          <Link href="#story" className={navLinkClass}>
            Our Story
          </Link>
          <Link href="#gallery" className={navLinkClass}>
            Gallery
          </Link>
        </nav>
        {/* button */}
        <button className="bg-[#FF6B35] hidden lg:flex text-white font-semibold leading-6 text-[16px] px-6 py-2.5 rounded-[18px] hover:bg-[#FF6B35CC] transition-colors duration-300 cursor-pointer">
          Book a Table
        </button>
      </div>
    </div>
  );
}
