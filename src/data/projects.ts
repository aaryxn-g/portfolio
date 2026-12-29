export interface ProjectEntry {
  id: string;
  title: string;
  /** Who it was done with, and when. */
  meta: string;
  paragraphs: string[];
  technologies: string;
  link?: { label: string; href: string };
}

/** Charts and images for each project are placed in components/Projects.tsx. */
export const PROJECTS: Record<"propnet" | "fairness" | "quantum" | "biomarkers" | "malware" | "metro", ProjectEntry> = {
  propnet: {
    id: "propnet",
    title: "Spotting misinformation by how it spreads",
    meta: "PropNet, team of four, Jan to Apr 2026",
    paragraphs: [
      "False stories can be written to sound real, but they still get shared differently. PropNet reads the sharing tree behind a story together with the tweets in it, and learns how much weight to give each.",
      "It scored a ROC-AUC of 0.989 on the UPFD benchmark, against 0.973 for a text-only BERT model. We also built a web demo that classifies unseen stories live.",
    ],
    technologies: "Graph attention networks, DistilBERT, PyTorch, Flask, D3",
    link: { label: "PropNet on GitHub", href: "https://github.com/f20230198-art/Graph-Based_Misinfo_detection" },
  },
  fairness: {
    id: "demographic-fairness",
    title: "Making a face classifier fairer",
    meta: "Lab research with Prof. Shivang Agarwal, Jul 2025 to Jan 2026",
    paragraphs: [
      "This model sorts faces into the five racial groups labelled in the UTKFace dataset. Trained the usual way, it got 90% of Caucasian faces right but only 26% of African American faces.",
      "I built a training pipeline with balanced sampling, a penalty for uneven accuracy between groups, and a minimum accuracy for every group. All five groups improved, and the widest gap fell from 69 points to 45. That gap is still large, and closing it further is the open problem.",
    ],
    technologies: "Deep learning, constrained optimization, algorithmic fairness",
    link: {
      label: "Fairness project on GitHub",
      href: "https://github.com/aaryxn-g/Mitigating-Demographic-Bias-in-Face-Recognition-Systems",
    },
  },
  quantum: {
    id: "quantum-mas",
    title: "Coordinating AI agents over quantum networks",
    meta: "Lab research with Dr. Elakkiya Rajasekar, Feb to Jul 2026",
    paragraphs: [
      "Agents that share entangled qubits can coordinate in ways ordinary networks can't, but qubits decay quickly and measuring one destroys its state.",
      "I co-developed a network design that plans around both limits. It schedules measurements so agents don't destroy each other's state, and drops routes whose qubits would decay before they could be used. We tested it in simulation against standard scheduling.",
    ],
    technologies: "Quantum networking, distributed AI, resource scheduling",
  },
  biomarkers: {
    id: "colorectal-biomarkers",
    title: "Finding biomarkers for colorectal cancer",
    meta: "Lab research with Dr. Neeru Sood, since Aug 2026",
    paragraphs: [
      "I'm applying machine learning to gene-expression data to look for biological markers of colorectal cancer, using models whose predictions can be explained. The work is ongoing and unpublished, so I'm keeping the details short here.",
    ],
    technologies: "Machine learning, bioinformatics",
  },
  malware: {
    id: "malware-traffic",
    title: "Telling spyware variants apart",
    meta: "Team project, Sep to Dec 2025",
    paragraphs: [
      "We compared five classifiers on 850 samples from three spyware variants. The most accurate model was a poor choice: SVM reached 82.9% but caught only 1 of the 30 test samples of the rarest variant. Naive Bayes caught 26 of them, but was right only 65.9% of the time overall.",
    ],
    technologies: "scikit-learn, classification, clustering",
    link: { label: "Spyware project on GitHub", href: "https://github.com/aaryxn-g/Malware-Traffic-Classification" },
  },
  metro: {
    id: "tokyo-metro",
    title: "Tokyo Metro route finder",
    meta: "Team project, Sep to Nov 2024",
    paragraphs: [
      "Our desktop app lets you pick two stations and draws a route between them. It chooses each next stop by track distance, distance left to the destination and a penalty for changing lines. That makes it quick, though the route isn't always the shortest one.",
    ],
    technologies: "Java, Swing, graph search",
    link: { label: "Team repository on GitHub", href: "https://github.com/Spideraarish/Metro-Tokyo" },
  },
};
