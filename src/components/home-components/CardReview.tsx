import { CiStar } from "react-icons/ci";
import { IoPersonCircleOutline, IoPersonOutline } from "react-icons/io5";

export default function CardReview() {
  return (
    <div tabIndex={0} className="flex group flex-col gap-6 bg-[#F8F9FA] rounded-2xl border border-[#E5E7EB] p-8 focus:bg-black cursor-pointer duration-500 transition-all ease-in-out focus:-translate-y-5">
      <p className="flex gap-1 text-[#FF6B35]">
        <CiStar />
        <CiStar />
        <CiStar />
        <CiStar />
        <CiStar />
      </p>
      <p className="text-[#222222] font-normal text-[18px] leading-7 italic group-focus:text-[#F8FAFC] ">
        "The truffle burger is absolutely divine. The atmosphere is warm and the
        service is impeccable. Definitely our new favorite spot in the city."
      </p>
      {/* member */}
      <div className="flex gap-4  items-center">
        {/* img */}
        <div className="w-12 h-12 rounded-full bg-gray-300 p-4 flex justify-center items-center">
          <IoPersonOutline />
        </div>
        {/* name */}
        <div className="flex flex-col">
          <h3 className="text-[#222222] font-bold text-[16px] leading-6 group-focus:text-white">
            Ehab Mohamed
          </h3>
          <p className="text-[#6B7280] font-normal text-[14px] leading-5 group-focus:text-[#6B7280]">
            Food Critic
          </p>
        </div>
      </div>
    </div>
  );
}
