import { MotionConfig } from "motion/react";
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
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <LeadershipAchievements />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
