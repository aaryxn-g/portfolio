import { MotionConfig } from "motion/react";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import LeadershipAchievements from "@/components/LeadershipAchievements";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <LeadershipAchievements />
        <Contact />
      </main>
    </MotionConfig>
  );
}
