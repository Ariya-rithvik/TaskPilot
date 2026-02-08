import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, jobTitle } = body;

    console.log("📧 MOCK EMAIL SENDING...");
    console.log(`To: ${email}`);
    console.log(`Subject: Application Received for ${jobTitle}`);
    console.log("Body: Your application has been auto-filled successfully!");

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    return NextResponse.json({ 
      success: true, 
      message: "Mock confirmation email sent! (Check server console)" 
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}