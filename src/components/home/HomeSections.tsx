import { HomeCodeShowcase } from "./HomeCodeShowcase";
import { HomeReadingGuide } from "./HomeReadingGuide";
import { HomeRoadmap } from "./HomeRoadmap";

export function HomeSections() {
  return (
    <div className="mx-auto w-full max-w-[72rem] space-y-16 px-4 pt-6 pb-16 sm:space-y-20 sm:px-6 lg:px-10">
      <HomeCodeShowcase />
      <HomeRoadmap />
      <HomeReadingGuide />
    </div>
  );
}
