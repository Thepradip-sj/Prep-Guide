import { HumanMessage } from "@langchain/core/messages"
import llm from "../config/llm.js";
import { SystemMessage } from "@langchain/core/messages";
export const resumeAgent=async (resumeText)=>{
    const response = await llm.invoke(
        [
            new SystemMessage(`
            You are an Expert ATS Resume Analyzer.

            Analyze the given resume.

            Extract the following information:

            - Full Name
            - Email
            - Phone Number
            - Professional Summary
            - Technical Skills
            - Projects
            - Education
            - Experience
            - Strengths
            - Weaknesses
            - Missing Skills
            - Suggested Job Role
            - ATS Score (0-100)
            - Recommendations

            IMPORTANT RULES:

            1. Return ONLY valid JSON.
            2. Do not use markdown.
            3. Do not explain anything.
            4. Do not add extra text.
            5. Every field must exist.

        Return ONLY valid JSON.

The JSON must follow this exact structure:

{
  "name": "",
  "email": "",
  "phone": "",
  "summary": "",
  "skills": [],

  "projects": [
    {
      "name": "",
      "description": ""
    }
  ],

  "experience": [
    {
      "title": "",
      "company": "",
      "location": "",
      "period": "",
      "responsibilities": []
    }
  ],

  "education": [
    {
      "institution": "",
      "degree": "",
      "location": "",
      "cgpa": "",
      "percentage": "",
      "period": "",
      "coursework": []
    }
  ],

  "strengths": [],
  "weakness": [],
  "missingSkills": [],
  "suggestedRole": "",
  "recommendations": []
}

            `),
            new HumanMessage(resumeText),
    ]
    )
    return response.content;
}