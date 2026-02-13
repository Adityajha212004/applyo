import { generateText } from "ai"

export async function generateResume(jobDescription: string, userBackground: string): Promise<string> {
  const { text } = await generateText({
    model: "google/gemini-2.0-flash",
    prompt: `Generate a professional resume based on the following:
    
User Background: ${userBackground}

Job Description: ${jobDescription}

Create a well-formatted resume that highlights relevant skills and experience for this job posting. Return only the resume content in a professional format.`,
  })

  return text
}

export async function generateCoverLetter(
  jobDescription: string,
  userBackground: string,
  companyName: string,
): Promise<string> {
  const { text } = await generateText({
    model: "google/gemini-2.0-flash",
    prompt: `Generate a professional cover letter for the following:

Company: ${companyName}
Job Description: ${jobDescription}
User Background: ${userBackground}

Create a compelling cover letter that addresses the specific requirements mentioned in the job posting. Return only the cover letter content.`,
  })

  return text
}
