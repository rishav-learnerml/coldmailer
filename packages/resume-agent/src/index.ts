export type TailorResult = {
  missingSkills: string[];
  atsKeywords: string[];
  summarySuggestions: string[];
  experienceSuggestions: string[];
  tailoredResumeMarkdown: string;
};

export async function tailorResume(
  resumeText: string,
  jobDescription: string,
): Promise<TailorResult> {
  return {
    missingSkills: [],
    atsKeywords: [],
    summarySuggestions: [],
    experienceSuggestions: [],
    tailoredResumeMarkdown: `# Tailored\n\n(placeholder)`,
  };
}
