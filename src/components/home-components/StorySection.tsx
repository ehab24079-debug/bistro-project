import Image from "next/image";
import Chef from "../../assets/imgs/chef .svg";
import { LuLeaf } from "react-icons/lu";
import { PiMedalLight } from "react-icons/pi";
export default function StorySection() {
  return (
    <div id="story" className="mt-20 md:mt-32 mb-20 md:mb-32 container mx-auto flex justify-center px-2  md:px-0 ">
      <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center overflow-hidden">
        {/* image */}
        <div className="relative">
          <Image
            src={Chef}
            alt="Chef"
            className="max-w-100 md:max-w-142 bg-cover"
          />
          <div className="absolute  bg-black/95 bottom-0 right-0 rounded-3xl p-8 hidden md:flex md:flex-col  ">
            <h2 className="text-4xl leading-10 font-bold text-white">15+</h2>
            <p className="text-[#6B7280] font-normal text-[14px] leading-5 tracking-[1.4px] uppercase pt-1">
              YEARS OF EXCELLENCE
            </p>
          </div>
        </div>
        {/* content */}
        <div className="flex flex-col gap-6 max-w-142">
          <h2 className="text-[#222222] font-bold text-3xl md:text-5xl leading-9 md:leading-16">
            Crafting stories on every plate since{" "}
            <b className="text-[#FF6B35]">2008</b>.
          </h2>
          <p className="text-[#6B7280] font-normal text-[18px] leading-7">
            Gourmet Bistro was born from a simple vision: to create a space
            where culinary excellence meets genuine hospitality. Our journey
            began in a small kitchen with big dreams, focusing on the purity of
            ingredients and the joy of shared meals.
          </p>
          <p className="text-[#6B7280] font-normal text-[18px] leading-7">
            Today, we continue that legacy, blending traditional techniques with
            modern innovation to bring you a menu that celebrates the best of
            the season.
          </p>
          <div className="flex gap-6">
            <div className="flex gap-3">
              {/* icon */}
              <div className="bg-[#FF6B351A] w-10 h-10 flex justify-center items-center text-[24px] text-[#FF6B35] rounded-lg">
                <LuLeaf />
              </div>
              {/* text */}
              <div className="flex flex-col gap-1">
                <h3 className="text-[#222222] font-bold text-[16px] leading-6">
                  Fresh Harvest
                </h3>
                <p className="text-[#6B7280] font-normal text-[14px] leading-5 ">Daily sourced organic ingredients.</p>
              </div>
            </div>
            <div className="flex gap-3">
              {/* icon */}
              <div className="bg-[#FF6B351A] w-10 h-10 flex justify-center items-center text-[24px] text-[#FF6B35] rounded-lg">
                <PiMedalLight />
              </div>
              {/* text */}
              <div className="flex flex-col gap-1">
                <h3 className="text-[#222222] font-bold text-[16px] leading-6">
                  Expert Chefs
                </h3>
                <p className="text-[#6B7280] font-normal text-[14px] leading-5 ">Award-winning culinary team.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
