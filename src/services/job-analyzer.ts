import nodemailer from "nodemailer";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType, UnderlineType } from "docx";
import fs from "fs";
import path from "path";
import { enhanceCoverLetter, enhanceRecommendations, getLLMStatus } from "./llm-service";

export interface JobAnalysisResult {
  jobTitle: string;
  company: string;
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  recommendations: string[];
  extractedFields: {
    [key: string]: string;
  };
}

export interface UserProfile {
  fullName: string;
  email: string;
  skills: string[];
  experience: string;
  summary: string;
}

// Email configuration
const SENDER_EMAIL = process.env.SENDER_EMAIL || "8428215330a@gmail.com";
const APP_PASSWORD = process.env.APP_PASSWORD || "kwuu xmzl jwsa sprp";

// Create nodemailer transporter for Gmail
const emailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: SENDER_EMAIL,
    pass: APP_PASSWORD,
  },
});

/**
 * Generate Word document for job application
 */
export async function generateApplicationDocument(
  jobTitle: string,
  companyName: string,
  userData: Record<string, string>,
  analysis: JobAnalysisResult
): Promise<Buffer> {
  const doc = new Document({
    sections: [
      {
        children: [
          // Header
          new Paragraph({
            children: [
              new TextRun({
                text: "JOB APPLICATION SUBMISSION",
                bold: true,
                size: 32,
                color: "0066CC",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            border: {
              bottom: {
                color: "0066CC",
                space: 1,
                style: BorderStyle.DOUBLE,
                size: 6,
              },
            },
          }),

          // Application Title
          new Paragraph({
            children: [
              new TextRun({
                text: `Position: ${jobTitle}`,
                bold: true,
                size: 28,
              }),
            ],
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 50 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: `Company: ${companyName}`,
                bold: true,
                size: 28,
              }),
            ],
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 200 },
          }),

          // Match Analysis Section
          new Paragraph({
            children: [
              new TextRun({
                text: "Match Analysis",
                bold: true,
                size: 28,
              }),
            ],
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 100, after: 100 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: `Match Score: ${analysis.matchScore}%`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 50 },
          }),

          // Matched Keywords Table
          new Paragraph({
            children: [
              new TextRun({
                text: "Matched Keywords (Your Skills):",
                bold: true,
              }),
            ],
            spacing: { after: 50 },
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: analysis.matchedKeywords.map(
                  keyword =>
                    new TableCell({
                      children: [new Paragraph(keyword)],
                      shading: { fill: "90EE90" },
                    })
                ),
              }),
            ],
          }),

          new Paragraph({ text: "", spacing: { after: 100 } }),

          // Missing Keywords if any
          ...(analysis.missingKeywords.length > 0
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: "Missing Keywords (Learn These):",
                      bold: true,
                    }),
                  ],
                  spacing: { after: 50 },
                }),
                new Table({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  rows: [
                    new TableRow({
                      children: analysis.missingKeywords.map(
                        keyword =>
                          new TableCell({
                            children: [new Paragraph(keyword)],
                            shading: { fill: "FFB6C6" },
                          })
                      ),
                    }),
                  ],
                }),
                new Paragraph({ text: "", spacing: { after: 100 } }),
              ]
            : []),

          // Recommendations
          new Paragraph({
            children: [
              new TextRun({
                text: "Learning Recommendations",
                bold: true,
                size: 28,
              }),
            ],
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 100, after: 100 },
          }),

          ...analysis.recommendations.map(
            (rec, idx) =>
              new Paragraph({
                text: `${idx + 1}. ${rec}`,
                spacing: { after: 50 },
                bullet: { level: 0 },
              })
          ),

          // Application Data Section
          new Paragraph({
            children: [
              new TextRun({
                text: "Application Details",
                bold: true,
                size: 28,
              }),
            ],
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
          }),

          ...Object.entries(userData).map(
            ([key, value]) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${key.replace(/_/g, " ").toUpperCase()}: `,
                    bold: true,
                  }),
                  new TextRun(value),
                ],
                spacing: { after: 50 },
              })
          ),

          // Footer
          new Paragraph({
            text: "",
            spacing: { before: 200 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "Generated by GhostFill - AI Job Application Assistant",
                color: "888888",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 100 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: `Generated on: ${new Date().toLocaleDateString()}`,
                color: "888888",
              }),
            ],
            alignment: AlignmentType.CENTER,
          }),
        ],
      },
    ],
  });

  return await Packer.toBuffer(doc);
}

/**
 * Extract and analyze job description using AI
 */
export async function analyzeJobDescription(
  jobDescription: string,
  userProfile: UserProfile,
  tamboClient?: unknown
): Promise<JobAnalysisResult> {
  // Common tech skills to look for
  const commonSkills = [
    "React",
    "Vue",
    "Angular",
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C++",
    "C#",
    "Go",
    "Rust",
    "Node.js",
    "Express",
    "Django",
    "Flask",
    "Spring Boot",
    "AWS",
    "Azure",
    "Google Cloud",
    "Docker",
    "Kubernetes",
    "Git",
    "CI/CD",
    "Jenkins",
    "GitHub Actions",
    "SQL",
    "MongoDB",
    "Redis",
    "PostgreSQL",
    "GraphQL",
    "REST API",
    "Microservices",
    "Agile",
    "Scrum",
    "Tailwind CSS",
    "Next.js",
    "Vue.js",
    "Three.js",
    "WebGL",
    "HTML",
    "CSS",
    "Sass",
    "Webpack",
    "Vite",
  ];

  const jobDescLower = jobDescription.toLowerCase();
  const userSkillsLower = userProfile.skills.map(s => s.toLowerCase());

  // Find matched keywords
  const matchedKeywords = commonSkills.filter(
    skill =>
      jobDescLower.includes(skill.toLowerCase()) &&
      userSkillsLower.some(us => us.includes(skill.toLowerCase()) || skill.toLowerCase().includes(us))
  );

  // Find missing keywords
  const missingKeywords = commonSkills.filter(
    skill => jobDescLower.includes(skill.toLowerCase()) && !userSkillsLower.some(us => us.includes(skill.toLowerCase()))
  );

  // Calculate match score
  const totalRelevantSkills = matchedKeywords.length + missingKeywords.length;
  const matchScore =
    totalRelevantSkills > 0 ? Math.round((matchedKeywords.length / totalRelevantSkills) * 100) : 50;

  // Generate recommendations based on missing keywords
  let recommendations = missingKeywords.slice(0, 4).map(skill => {
    const keywordMap: Record<string, string> = {
      python: "Learn Python basics and popular libraries like Django, Flask, or FastAPI",
      aws: "Get AWS certification or take an AWS cloud computing course",
      docker: "Complete Docker and containerization tutorial for DevOps skills",
      kubernetes: "Learn Kubernetes orchestration for production deployments",
      go: "Learn Go programming language for building scalable systems",
      rust: "Master Rust for systems programming and performance-critical applications",
      graphql: "Build GraphQL APIs as an alternative to REST",
      "c++": "Learn C++ for systems programming and game development",
      microservices: "Study microservices architecture patterns and implementation",
      ci: "Set up CI/CD pipelines with GitHub Actions or Jenkins",
      agile: "Get Agile or Scrum certification for project management",
      azure: "Learn Microsoft Azure cloud platform",
      "google cloud": "Explore Google Cloud Platform services",
    };

    // Find match in the map
    for (const [key, value] of Object.entries(keywordMap)) {
      if (skill.toLowerCase().includes(key)) {
        return value;
      }
    }

    return `Learn ${skill} - it's highly requested in job postings`;
  });

  // Try to enhance recommendations with LLM if available
  try {
    const enhancedRecs = await enhanceRecommendations(missingKeywords, userProfile.experience);
    if (enhancedRecs.length > 0) {
      recommendations = enhancedRecs;
    }
  } catch (error) {
    console.warn("⚠️ LLM enhancement failed, using basic recommendations");
  }

  // Extract form fields from job description
  const extractedFields = await extractFormFieldsFromJobDescription(jobDescription, userProfile);

  return {
    jobTitle: extractJobTitle(jobDescription),
    company: extractCompanyName(jobDescription),
    matchScore,
    matchedKeywords,
    missingKeywords,
    recommendations,
    extractedFields,
  };
}

/**
 * Extract job title from job description
 */
function extractJobTitle(jobDescription: string): string {
  // Look for common patterns
  const patterns = [/^.*?(?:Position|Role|Title|Apply for|Hiring|Seeking).{0,20}([A-Z][^\n.]+)/i, /^([A-Z][^\n]+)(?:\n|$)/];

  for (const pattern of patterns) {
    const match = jobDescription.match(pattern);
    if (match && match[1]) {
      return match[1].trim().slice(0, 80);
    }
  }

  return "Dear Candidate";
}

/**
 * Extract company name from job description
 */
function extractCompanyName(jobDescription: string): string {
  // Look for company patterns
  const patterns = [/(?:Company|Organization|at|by)\s*[:\-]?\s*([A-Z][^\n.,]+)/i, /([\w\s&.,]+)\s+(?:is hiring|is looking|seeks)/i];

  for (const pattern of patterns) {
    const match = jobDescription.match(pattern);
    if (match && match[1]) {
      return match[1].trim().slice(0, 60);
    }
  }

  return "Company";
}

/**
 * Extract form fields from job description and user profile
 */
async function extractFormFieldsFromJobDescription(
  jobDescription: string,
  userProfile: UserProfile
): Promise<Record<string, string>> {
  // Try to use LLM for enhanced cover letter
  let coverLetter: string;
  try {
    coverLetter = await enhanceCoverLetter(jobDescription, userProfile.fullName, userProfile.skills);
  } catch (error) {
    // Fallback to basic cover letter
    const skillsSummary = userProfile.skills.slice(0, 5).join(", ");
    coverLetter = `Dear Hiring Manager,\n\nI am interested in this position because my experience in ${skillsSummary} aligns well with the requirements. With ${userProfile.experience} of experience, I am confident I can contribute effectively to your team.\n\nBest regards,\n${userProfile.fullName}`;
  }

  return {
    full_name: userProfile.fullName,
    email: userProfile.email,
    phone: "",
    cover_letter: coverLetter,
    experience_years: extractYearsOfExperience(userProfile.experience),
    agree_to_terms: "false",
  };
}

/**
 * Extract years of experience from a string
 */
function extractYearsOfExperience(experience: string): string {
  const match = experience.match(/(\d+)\s*(?:year|yr)/i);
  return match ? match[1] : "3";
}

/**
 * Send confirmation email with application details and Word document attachment
 */
export async function sendConfirmationEmail(
  email: string,
  jobTitle: string,
  companyName: string,
  applicationData: Record<string, string>,
  analysis?: JobAnalysisResult
): Promise<boolean> {
  try {
    // Generate Word document
    const docBuffer = await generateApplicationDocument(
      jobTitle,
      companyName,
      applicationData,
      analysis || {
        jobTitle,
        company: companyName,
        matchScore: 0,
        matchedKeywords: [],
        missingKeywords: [],
        recommendations: [],
        extractedFields: applicationData,
      }
    );

    // Create email content
    const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <h2 style="color: #0066cc; border-bottom: 3px solid #0066cc; padding-bottom: 10px;">✅ Application Submitted Successfully!</h2>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6;">
          Dear Applicant,<br><br>
          Thank you for submitting your application for the <strong>${jobTitle}</strong> position at <strong>${companyName}</strong>.
        </p>

        <div style="background-color: #f0f8ff; padding: 20px; border-left: 4px solid #0066cc; margin: 20px 0; border-radius: 5px;">
          <h3 style="color: #0066cc; margin-top: 0;">Application Summary</h3>
          <table style="width: 100%; font-size: 14px;">
            ${Object.entries(applicationData)
              .map(
                ([key, value]) => `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 8px; font-weight: bold; color: #333; width: 30%;">${key.replace(/_/g, " ").toUpperCase()}:</td>
                <td style="padding: 8px; color: #666;">${value.slice(0, 150)}${value.length > 150 ? "..." : ""}</td>
              </tr>
            `
              )
              .join("")}
          </table>
        </div>

        ${
          analysis
            ? `
        <div style="background-color: #f0fff0; padding: 20px; border-left: 4px solid #22c55e; margin: 20px 0; border-radius: 5px;">
          <h3 style="color: #22c55e; margin-top: 0;">Match Analysis</h3>
          <p style="font-size: 14px; color: #333;">
            <strong>Match Score:</strong> ${analysis.matchScore}%<br>
            <strong>Matched Skills:</strong> ${analysis.matchedKeywords.join(", ") || "None"}<br>
            <strong>Skills to Learn:</strong> ${analysis.missingKeywords.join(", ") || "None"}
          </p>
        </div>
        `
            : ""
        }

        <div style="background-color: #fff3cd; padding: 20px; border-left: 4px solid #ffc107; margin: 20px 0; border-radius: 5px;">
          <h3 style="color: #856404; margin-top: 0;">📎 Word Document Attached</h3>
          <p style="font-size: 14px; color: #333;">
            Your complete application details and match analysis have been saved in a Word document for your records. You can download it from the attachment.
          </p>
        </div>

        <p style="color: #666; font-size: 14px; margin-top: 30px;">
          <strong>Need to make changes?</strong><br>
          Simply reply to this email with any corrections or updates needed in your application.
        </p>

        <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">

        <p style="color: #999; font-size: 12px; text-align: center;">
          GhostFill - AI Job Application Assistant<br>
          Powered by Tambo AI<br>
          <em>Helping you apply smarter, faster, and better</em>
        </p>
      </div>
    </div>
    `;

    // Send email with Word document attachment
    const mailOptions = {
      from: SENDER_EMAIL,
      to: email,
      subject: `✅ Application Submitted - ${jobTitle} at ${companyName}`,
      html: htmlContent,
      attachments: [
        {
          filename: `Application_${jobTitle.replace(/\s+/g, "_")}_${Date.now()}.docx`,
          content: docBuffer,
        },
      ],
    };

    // Send email
    await emailTransporter.sendMail(mailOptions);
    console.log(`✅ Confirmation email sent to: ${email}`);
    console.log(`📄 Word document attached: Application_${jobTitle.replace(/\s+/g, "_")}.docx`);

    return true;
  } catch (error) {
    console.error("❌ Email sending failed:", error);
    return false;
  }
}
