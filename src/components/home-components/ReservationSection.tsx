import { CiLocationOn } from "react-icons/ci";
import { FiPhoneCall } from "react-icons/fi";
import BookingForm from "./BookingForm";

export default function ReservationSection() {
  return (
    <div id="Reservation" className="bg-[#F8F9FA]">
      <div className="container mx-auto w-full flex flex-col lg:flex-row gap-8 justify-center items-center px-4 lg:px-0 mt-20 md:mt-32 mb-20 md:mb-32 ">
        <div className="">
          {/* text */}
          <div className="flex flex-col gap-8 max-w-[560px]">
            <h2 className="text-[#222222] text-3xl md:text-5xl leading-9 md:leading-12 font-bold">
              Ready to experience it  yourself?
            </h2>
            <p className="text-[#6B7280] font-normal text-[18px] leading-7">
              Book your table online in seconds. For parties larger than 10,
              please contact us directly via phone.
            </p>
            {/* Call Us */}
            <div className="flex gap-4">
                {/* icon */}
                <div className="bg-white rounded-2xl p-3 md:p-4 text-[#FF6B35] flex justify-center items-center">
                    <FiPhoneCall size={20} />
                </div>
                {/* text */}
                <div className="">
                    <p className="text-[#6B7280] font-medium text-[14px] leading-5">Call Us</p>
                    <p className="text-[#222222] font-bold text-[18px] leading-7">+1 (555) 000-1234</p>
                </div>
            </div>
            {/* Visit Us */}
            <div className="flex gap-4">
                {/* icon */}
                <div className="bg-white rounded-2xl p-3 md:p-4 text-[#FF6B35] flex justify-center items-center">
                    <CiLocationOn size={20} />
                </div>
                {/* text */}
                <div className="">
                    <p className="text-[#6B7280] font-medium text-[14px] leading-5">Visit Us</p>
                    <p className="text-[#222222] font-bold text-[18px] leading-7">123 Culinary Ave, Food District</p>
                </div>
            </div>
          </div>
        </div>
          {/* form */}
            <BookingForm/>
      </div>
    </div>
  );
}
