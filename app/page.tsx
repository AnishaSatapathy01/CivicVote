import HowCivicVoteHelpsYou from "@/components/Common/howcard/how";
import HeroSection from "@/components/home/HeroSection";
import NonPartisanNotice from "@/components/NonPartisanNotice";
import Ready from "@/components/ready";






export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <NonPartisanNotice />
      <HowCivicVoteHelpsYou />
      <Ready />
    </main>
  );
}
