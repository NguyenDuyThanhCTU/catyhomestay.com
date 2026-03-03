import AboutHero from "@components/client/about/AboutHero";
import AboutIntro from "@components/client/about/AboutIntro";
import HistoryTimeline from "@components/client/about/HistoryTimeline";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pt-[132px]">
      {" "}
      {/* pt-20 để tránh header đè */}
      <AboutHero />
      <AboutIntro />
      <HistoryTimeline />
    </div>
  );
}
