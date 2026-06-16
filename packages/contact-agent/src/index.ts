export type ContactExtract = {
  recruiterName?: string;
  recruiterEmail?: string;
  recruiterPhone?: string;
  hiringManager?: string;
  company?: string;
  confidence: number;
};

export async function extractContactsFromJD(
  text: string,
): Promise<ContactExtract> {
  return { confidence: 0.0 };
}
