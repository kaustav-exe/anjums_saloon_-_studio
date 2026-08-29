import HeroSection from "../components/home/HeroSection";
import HeritageSection from "../components/home/HeritageSection";
import PhilosophySection from "../components/home/PhilosophySection";
import FeaturedServices from "../components/home/FeaturedServices";
import TransformationsSection from "../components/home/TransformationsSection";
import HomeReviews from "../components/home/HomeReviews";
import LocationMetricsBar from "../components/home/LocationMetricsBar";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HeritageSection />
      <PhilosophySection />
      <FeaturedServices />
      <TransformationsSection />
      <HomeReviews />
      <LocationMetricsBar />
    </main>
  );
}
