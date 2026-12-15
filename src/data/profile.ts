// ============================================================
// EDIT THIS FILE to personalize your website.
// All content on the site comes from this single file.
// ============================================================

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repo?: string; // source code URL
}

export const profile = {
  name: "PAN Jiafeng",
  tagline: "Full-Stack Developer based in Hong Kong",
  bio: "A developer passionate about turning ideas into reality, finding inspiration for interesting projects in everyday life. I enjoy exploring new technologies and applying them to creative, clever concepts.",
  socials: {
    github: "https://github.com/BrianPJFRANK",
    linkedin: "https://www.linkedin.com/in/brian-pan-24b090392",
    email: "brianpan.jf@gmail.com",
  },
  projects: [
    {
      title: "ChunkMaster",
      description:
        "An English phrase trainer with flashcards, fill-in-the-blank, spaced review, and human-approved AI lessons.",
      tags: ["TypeScript", "NestJS", "PostgreSQL", "AI"],
      repo: "https://github.com/PJ7eng/ChunkMethodEnglishLearningProject",
    },
    {
      title: "PocketNote",
      description:
        "An Android app for money, tasks, and notes. Everything stays on the phone, with backup to the user's own Google Drive.",
      tags: ["Android", "React", "TypeScript", "SQLite", "Capacitor", "Local-first"],
      repo: "https://github.com/BrianPJFRANK/PocketNote",
    },
    {
      title: "LLM_DiffRec",
      description:
        "Extends a diffusion recommender with BGE-M3 item embeddings so sparse users still get useful suggestions. Compares concat, dual-stream, and FiLM fusion on review data, including cold-start splits.",
      tags: ["Recommendation Systems", "Diffusion Models", "LLM Embeddings", "Cold-Start", "PyTorch"],
      repo: "https://github.com/BrianPJFRANK/LLM_DiffRec",
    },
  ] satisfies Project[],
};
