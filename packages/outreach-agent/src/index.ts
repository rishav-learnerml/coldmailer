export type EmailVariant = "direct" | "technical" | "startup" | "short";

export function generateEmailVariants(jobDescription: string, profile: any) {
  return [
    {
      variant: "direct",
      subject: "Direct: Opportunity",
      body: "Hello, I am interested.",
    },
    {
      variant: "technical",
      subject: "Technical: My fit",
      body: "Hello, I have experience.",
    },
    {
      variant: "startup",
      subject: "Startup fit",
      body: "Hi, excited to join.",
    },
    { variant: "short", subject: "Quick note", body: "Quick intro." },
  ];
}
