import Image from "next/image";
import stake from "../../assets/imgs/Stake.svg";
import seafood from "../../assets/imgs/seafood.svg";
import table from "../../assets/imgs/table.svg";
import juice from "../../assets/imgs/juice.svg";

export default function GallerySection() {
  return (
    <div id="gallery" className="bg-[#F8F9FA] ">
    <div className="container mx-auto w-full flex flex-col justify-center items-center mt-20 md:mt-32 mb-20 md:mb-32 ">
      {/* text */}
      <div className="text-center max-w-2xl flex flex-col gap-6 mb-16">
        <h2 className=" font-bold text-3xl md:text-5xl leading-9 md:leading-12 text-[#222222]">
          Visual Feast
        </h2>
        <p className="font-normal text-[18px] leading-7 text-[#6B7280]">
          A glimpse into our kitchen and the vibrant atmosphere we've created
          for you.
        </p>
      </div>
      {/* Gallery  */}
      <div className="grid grid-cols-1 lg:grid-cols-2  items-start">
        {/* left side */}
        <div className="px-1 md:px-0 flex justify-start md:justify-center">
          <Image src={stake} alt="Stake" className="w-full object-cover" />
        </div>
        {/* right side */}
        <div className="flex flex-col  md:gap-6 px-1 md:px-0 ">
          <div className="flex justify-start md:justify-center">
            <Image src={seafood} alt="Seafood" className="w-full  object-cover" />
          </div>
          <div className="flex gap-4   lg:gap-6 justify-center  ">
            <Image src={table} alt="table" className="  h-[256px] w-[170px] md:h-[286px] md:w-full object-cover rounded-3xl" />
            <Image src={juice} alt="juice"  className="  h-[256px] w-[170px] md:h-[286px] md:w-full object-cover rounded-3xl"/>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
