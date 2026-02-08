import { NextResponse } from "next/server";
import { analyzeJobDescription, sendConfirmationEmail } from "@/services/job-analyzer";

/**
 * POST /api/jobs/analyze
 * 
 * Analyzes a job description against user profile and returns:
 * - Match score
 * - Matched keywords
 * - Missing keywords
 * - Learning recommendations
 * - Pre-filled form fields
 */
export async function POST(req: Request) {
  try {
    const { jobDescription, userProfile } = await req.json();

    if (!jobDescription || !userProfile) {
      return NextResponse.json(
        { error: "Missing jobDescription or userProfile" },
        { status: 400 }
      );
    }

    // Mock Tambo client since we don't have actual client in API route
    const tamboClient = null;

    // Analyze the job
    const analysis = await analyzeJobDescription(
      jobDescription,
      userProfile,
      tamboClient
    );

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Job analysis failed:", error);
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}
