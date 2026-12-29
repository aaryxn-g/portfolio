export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  date: string;
  text: string;
  image: { src: string; alt: string; position: string };
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "jio",
    role: "Telecom networking intern",
    organization: "Reliance Jio Infocomm, Chandigarh",
    date: "Jun to Aug 2025",
    text: "Compared failed calls between mobile operators using 3GPP cause codes, the standard codes networks log when a call drops, to show where reliability could improve. Alongside that, I studied how 4G and 5G networks register phones, hand them between towers and carry voice.",
    image: { src: "/images/experience-jio.jpg", alt: "Aaryan at the Reliance Jio office", position: "50% 22%" },
  },
  {
    id: "bits",
    role: "Professional assistant, computer laboratory",
    organization: "BITS Pilani, Dubai Campus",
    date: "Feb 2025 to Jun 2026",
    text: "Helped students debug their C and SQL during programming and database labs, and wrote notes and practice material for the sessions.",
    image: { src: "/images/experience-bits.jpg", alt: "Aaryan helping a group of students at a laptop", position: "50% 48%" },
  },
  {
    id: "orbitx",
    role: "Exhibitor, Future Blockchain Summit",
    organization: "OrbitX Technologies, GITEX Global",
    date: "Oct 2024",
    text: "Explained stablecoin payment cards to customers and investors on the show floor, and gathered notes on use cases and competitors.",
    image: { src: "/images/experience-orbitx.jpg", alt: "Aaryan talking with a visitor at GITEX", position: "50% 24%" },
  },
];
