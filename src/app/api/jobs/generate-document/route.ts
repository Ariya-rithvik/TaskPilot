import { NextResponse } from "next/server";
import { generateApplicationDocument, type JobAnalysisResult } from "@/services/job-analyzer";

/**
 * POST /api/jobs/generate-document
 * 
 * Generates and returns a Word document with application details
 * Allows users to download the document directly
 */
export async function POST(req: Request) {
  try {
    const { jobTitle, companyName, applicationData, analysis } = await req.json();

    if (!jobTitle || !companyName || !applicationData) {
      return NextResponse.json(
        { error: "Missing required fields: jobTitle, companyName, applicationData" },
        { status: 400 }
      );
    }

    // Generate Word document
    const docBuffer = await generateApplicationDocument(
      jobTitle,
      companyName,
      applicationData,
      analysis as JobAnalysisResult | undefined
    );

    // Return document as downloadable file
    return new NextResponse(docBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="Application_${jobTitle.replace(/\s+/g, "_")}_${Date.now()}.docx"`,
      },
    });
  } catch (error) {
    console.error("Document generation failed:", error);
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}
