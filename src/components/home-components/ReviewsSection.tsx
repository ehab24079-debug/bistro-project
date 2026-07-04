import CardReview from "./CardReview";

export default function ReviewsSection() {
  return (
    <div className="mt-20 md:mt-32 mb-20 md:mb-32 container mx-auto">
      <div className=" w-full px-4 md:px-45  ">
        {/* text */}
        <div className="flex flex-col gap-6 max-w-[650px]">
          <h2 className="text-[#222222] font-bold text-3xl md:text-5xl leading-9 md:leading-12">
            What our guests are <br /> <b className="text-[#FF6B35]">saying</b>.
          </h2>
          <p className="text-[#6B7280] font-normal text-[18px] leading-7">
            Real reviews from people who have experienced the magic of Gourmet
            Bistro.
          </p>
        </div>
        {/* buttons */}
        <div className="flex justify-end gap-4 mt-8 mb-16">
          <button className="btn btn-circle">❮</button>
          <button className="btn btn-circle">❯</button>
        </div>
        {/* reviews */}
        <div className="grid grid-cols-1  lg:grid-cols-3 gap-8">
          {/* Cards */}
          <CardReview />
          <CardReview />
          <CardReview />
        </div>
      </div>
    </div>
  );
}
