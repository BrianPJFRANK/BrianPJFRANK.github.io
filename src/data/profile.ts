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
      title: "Ez2Read",
      description:
        "Ez2Read is a local-first reading workbench. Import a web page, PDF, DOCX, Markdown, or plain text file, read the cleaned article, then use a model you configure to mark key passages, write a summary, and keep notes beside the original text. Articles, analysis, notes, and the API key stay on your computer. There is no account and no cloud sync. The interface supports English, Simplified Chinese, and Traditional Chinese, and a Windows installer is available.",
      tags: ["Reading tool", "Local-first", "AI summary", "Electron", "Next.js"],
      repo: "https://github.com/BrianPJFRANK/Ez2Read",
    },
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
