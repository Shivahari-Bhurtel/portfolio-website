import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "01",
    name: "TB Chest X-ray Screening",
    category: "Healthcare AI",
    description:
      "Built a computer vision workflow to help screen chest X-rays for tuberculosis using transfer learning and medical image preprocessing. The goal was to create a simple, practical diagnostic support system with clear, interpretable model behavior.",
    github: "https://github.com/Shivahari-Bhurtel/TB-Chest-Xray-Screening-",
    demo: null,
    image: "tb-chest-xray.png",
    optimizedImage: "tb-chest-xray.webp",
    imageAlt: "TB Chest X-ray Screening project",
    technologies: ["Computer vision", "Transfer learning"],
  },
  {
    id: "02",
    name: "Dog Skin Disease Classification",
    category: "Computer Vision",
    description:
      "Developed a small-scale image classification system for identifying common dog skin conditions. The project focused on building a reliable visual recognition pipeline using CNNs and transfer learning for early, real-world screening support.",
    github:
      "https://github.com/Shivahari-Bhurtel/Dog-Skin-Disease-Classification-",
    demo: null,
    image: "dog-skin-disease.png",
    optimizedImage: "dog-skin-disease.webp",
    imageAlt: "Dog Skin Disease Classification project",
    technologies: ["CNNs", "Transfer learning"],
  },
  {
    id: "03",
    name: "Student Final Grade Prediction",
    category: "Machine Learning",
    description:
      "Explored predictive modeling to estimate student outcomes from academic patterns. This project applied data cleaning, feature selection, and model comparison to understand how machine learning can support decision-making in education.",
    github:
      "https://github.com/Shivahari-Bhurtel/student_final_grade_prediction_ml.ipynb",
    demo: null,
    image: "student-grade-prediction.png",
    optimizedImage: "student-grade-prediction.webp",
    imageAlt: "Student Final Grade Prediction project",
    technologies: ["Predictive modeling", "Model comparison"],
  },
  {
    id: "04",
    name: "Shram AI Chat",
    category: "AI / LLM Engineering",
    description:
      "Developed an AI-powered conversational assistant for Shram Bazaar, integrating Google Gemini with platform-specific context to provide intelligent job guidance, resume assistance, career support, and help navigating the platform. Built with FastAPI to deliver AI capabilities through a dedicated backend service.",
    github: "https://github.com/Shivahari-Bhurtel/Shram-AI",
    relatedRepository: {
      label: "Shram Bazaar platform",
      url: "https://github.com/Shivahari-Bhurtel/Shram-Bazaar--Marketplace",
    },
    demo: null,
    image: "shram-ai-chat.png",
    optimizedImage: "shram-ai-chat.webp",
    imageAlt: "Shram AI Chat assistant interface for Shram Bazaar",
    technologies: ["Gemini", "FastAPI"],
  },
];
