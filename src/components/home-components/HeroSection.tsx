import { IoMdBook } from "react-icons/io";
import { PiCalendarCheckBold } from "react-icons/pi";

export default function HeroSection() {
  return (
    <div id="home" className="bg-[url('/HeroSec_img.svg')] bg-cover bg-center max-h-screen  h-dvh overflow-hidden ">
      {/* Content for the hero section */}
      <div className="flex flex-col justify-center items-start h-full max-w-[690px] mx-auto text-center gap-6 px-2  md:px-0">
        <div className="bg-[#FF6B351A] py-1.5 px-4 rounded-full ">
          <p className="uppercase  text-[14px] font-bold leading-5 tracking-[0.35px] text-[#FF6B35] ">
            THE ART OF DINING
          </p>
        </div>
        <h2 className="text-4xl md:text-[72px] leading-11 md:leading-24 font-bold  text-start text-white">
          Elevated culinary <b className="text-[#FF6B35]">experiences</b> for
          every palate.
        </h2>
        <p className="text-[16px] md:text-[20px] leading-7 md:leading-8  font-normal text-[#E5E7EB]/80 text-start max-w-[512px] ">
          Discover a symphony of flavors crafted with locally sourced
          ingredients and exceptional passion.
        </p>
        {/* buttons */}
        <div className="flex flex-col md:flex-row w-full md:w-fit gap-4 ">
          <button className="bg-[#FF6B35] text-white font-semibold leading-6 text-[16px] px-8 py-4 rounded-[16px] hover:bg-[#FF6B35CC] transition-colors duration-300 flex gap-2 items-center cursor-pointer justify-center">
            <span>
              <IoMdBook className="text-xl" />
            </span>
            View Menu
          </button>
          <button className="bg-[#FFFFFF33]/80 border border-[#FFFFFF33]/20 text-white font-semibold leading-6 text-[16px] px-8 py-4 rounded-[16px] hover:bg-[#FFFFFF33]/90 transition-colors duration-300 flex gap-2 items-center cursor-pointer justify-center">
            <span>
              <PiCalendarCheckBold className="text-xl" />
            </span>
            Book a Table
          </button>
        </div>
      </div>
    </div>
  );
}
