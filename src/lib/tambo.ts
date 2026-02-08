import { z } from "zod";
import { DraftForm } from "@/components/ghost/DraftForm";
import { JobAnalyzer } from "@/components/tambo/job-analyzer";
import { JobApplicationForm } from "@/components/tambo/job-application-form";
import type { TamboComponent } from "@tambo-ai/react";

export const components: TamboComponent[] = [
  {
    name: "render_draft_form",
    description: "Renders the form UI. CRITICAL: You MUST populate the 'fields' array with the input fields you expect to find on the page (e.g. Name, Email, Project). Do NOT leave 'fields' empty. If you don't know the user's value, leave 'value' as an empty string or a placeholder. After auto-filling, sends confirmation email with Word document of application details.",
    component: DraftForm,
    propsSchema: z.object({
      targetUrl: z.string().describe("The URL of the form to fill"),
      jobTitle: z.string().optional().describe("Title of the job being applied for"),
      companyName: z.string().optional().describe("Name of the company"),
      matchScore: z.number().optional().describe("Match score percentage for job"),
      matchedKeywords: z.array(z.string()).optional().describe("Skills that match the job"),
      missingKeywords: z.array(z.string()).optional().describe("Skills needed for the job"),
      recommendations: z.array(z.string()).optional().describe("Learning recommendations"),
      fields: z.array(z.object({
        id: z.string().describe("Unique ID for the field (e.g. 'full_name')"),
        label: z.string().describe("Human readable label (e.g. 'Full Name')"),
        value: z.string().describe("The value to fill. If unknown, use an empty string."),
        isUnsure: z.boolean().default(false).describe("Set to true if you are guessing the value"),
        options: z.array(z.string()).optional()
      })),
    }),
  },
  {
    name: "show_job_analyzer",
    description: "Shows AI job match analysis with Match Score, matched keywords in green, missing keywords in red box with learning recommendations. Use this when analyzing a job opportunity. Always provide matchedKeywords and missingKeywords.",
    component: JobAnalyzer,
    propsSchema: z.object({
      jobTitle: z.string().describe("The job position title (e.g., 'Senior React Developer')"),
      matchScore: z.number().describe("Match percentage 0-100 based on user skills vs job requirements"),
      matchedKeywords: z.array(z.string()).describe("Skills user has that match job (e.g. React, TypeScript, Next.js)"),
      missingKeywords: z.array(z.string()).describe("Required skills user is missing (e.g. Python, AWS, Docker)"),
      recommendations: z.array(z.string()).describe("Learning recommendations for missing skills"),
      userSkills: z.array(z.string()).optional().describe("List of user's current skills"),
    }),
  },
  {
    name: "show_job_application_form",
    description: "Renders a job application form with fields auto-filled by AI. Fields marked as aiGenerated should prompt user review. Include confirmation email field. Use this for capturing job application details.",
    component: JobApplicationForm,
    propsSchema: z.object({
      jobTitle: z.string().describe("The job title being applied for"),
      companyName: z.string().describe("The company name"),
      fields: z.array(z.object({
        id: z.string().describe("Field ID (e.g., 'full_name', 'cover_letter')"),
        label: z.string().describe("Field label for display"),
        type: z.enum(["text", "email", "textarea", "select", "checkbox"]).describe("Input type"),
        value: z.string().describe("Pre-filled value (can be empty)"),
        required: z.boolean().describe("Whether field is required"),
        options: z.array(z.string()).optional().describe("For select fields"),
        placeholder: z.string().optional(),
        aiGenerated: z.boolean().optional().describe("Mark true if AI generated this value"),
        needsReview: z.boolean().optional().describe("Mark true if value needs user review"),
      })).describe("Form fields with auto-filled values from job description analysis"),
    }),
  }
];

export const tools = [];