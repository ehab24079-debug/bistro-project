export default function BookingForm() {
    const FormStyle="w-full border border-[#E5E7EB] bg-[#F8F9FA] font-medium md:text-[16px] leading-[100%] rounded-2xl px-5 py-4 mt-0.5 focus:outline-[#FF6B35]  "
  return (
    <div className="bg-white rounded-2xl p-8 md:p-12 flex flex-col gap-6 w-full max-w-[560px] border border-[#E5E7EB]">
      {/* Name & Email */}
      <div className="flex flex-col md:flex-row w-full gap-6 ">
        <div className="">
          <p className="text-[#222222] font-semibold text-[14px] leading-5">
            Full Name
          </p>
          <input
            type="text"
            placeholder="John Doe"
            className={FormStyle}
          />
        </div>
        <div className="">
          <p className="text-[#222222] font-semibold text-[14px] leading-5">
            Email Address
          </p>
          <input
            type="text"
            placeholder="john@example.com"
            className={FormStyle}
          />
        </div>
      </div>
      {/* Date & Time */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Date */}
        <div className="">
            <p className="text-[#222222] font-semibold text-[14px] leading-5">Date</p>
            <input type="text" placeholder="mm/dd/yyyy" className={FormStyle} />
        </div>
        {/* Time */}
        <div className="">
            <p className="text-[#222222] font-semibold text-[14px] leading-5">Time</p>
            <input type="text" placeholder="7:00 PM" className={FormStyle} />
        </div>
        {/* Guests */}
        <div className="">
            <p className="text-[#222222] font-semibold text-[14px] leading-5">Guests</p>
            <input type="text" placeholder="2 People" className={FormStyle} />
        </div>
        
      </div>
      {/* Notes */}
      <div className="">
        <p className="text-[#222222] font-semibold text-[14px] leading-5">Special Notes</p>
        <textarea placeholder="Any allergies or special requests?" className={`${FormStyle} min-h-[106px] resize-none text-[14px]  `} />
      </div>
      {/* Submit */}
      <button className="bg-[#FF6B35] text-white font-bold text-[18px] leading-7 rounded-2xl px-5 py-5 hover:bg-[#e05a2b] min-h-[68px] cursor-pointer transition-colors duration-300">
        Confirm Reservation
      </button>
    </div>
  );
}
