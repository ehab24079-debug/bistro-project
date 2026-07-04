import GallerySection from "@/components/home-components/GallerySection";
import HeroSection from "@/components/home-components/HeroSection";
import ReservationSection from "@/components/home-components/ReservationSection";
import ReviewsSection from "@/components/home-components/ReviewsSection";
import StorySection from "@/components/home-components/StorySection";

export default function page() {
  return (
    <div className="flex flex-col gap-4 ">
      <HeroSection />
      <StorySection />
      <GallerySection/>
      <ReviewsSection />
      <ReservationSection/>
    </div>
  );
}
