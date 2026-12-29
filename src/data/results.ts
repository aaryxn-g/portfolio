/** Per-group accuracy (%) from the UTKFACE-Bias-Detection README. */
export const FAIRNESS = [
  { group: "Caucasian", before: 89.78, after: 92.27 },
  { group: "Asian", before: 71.77, after: 89.52 },
  { group: "Indian", before: 57.67, after: 80.95 },
  { group: "African American", before: 26.39, after: 61.11 },
  { group: "Others", before: 21.15, after: 46.79 },
];

/** Pooled test ROC-AUC over 5 seeds, from results/upfd_multiseed_summary.csv. */
export const PROPNET = [
  { model: "PropNet", note: "text, graph and structure", mean: 0.989, std: 0.004 },
  { model: "BERT", note: "text only", mean: 0.973, std: 0.001 },
  { model: "Random forest", note: "structure only", mean: 0.795, std: 0.011 },
  { model: "Graph network", note: "graph only", mean: 0.725, std: 0.146 },
];

/** Test set of 170 samples, 30 of them Variant 1. From Classification_Results_5Methods in the repo. */
export const MALWARE = [
  { model: "SVM", accuracy: 82.9, variant1: 1 },
  { model: "K-nearest neighbors", accuracy: 81.2, variant1: 11 },
  { model: "Gradient boosting", accuracy: 80.0, variant1: 7 },
  { model: "Decision tree", accuracy: 78.8, variant1: 14 },
  { model: "Naive Bayes", accuracy: 65.9, variant1: 26 },
];
