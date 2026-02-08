import { NextResponse } from "next/server";
import puppeteer from "puppeteer";

export async function POST(req: Request) {
  try {
    const { url, data } = await req.json();
    
    // 1. Force the URL to be your local Jobs page if not provided
    // This ensures the demo ALWAYS works on your machine.
    const targetUrl = url || "http://localhost:3000/jobs"; 
    
    console.log(`👻 GhostFill: Starting for ${targetUrl}`);

    const browser = await puppeteer.launch({
      headless: false, // Keep false so you can see it working!
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    try {
      await page.goto(targetUrl, { waitUntil: "networkidle0", timeout: 15000 });
    } catch (e) {
      console.warn("⚠️ Page load timeout (continuing anyway):", e);
    }

    // 2. Loop through fields and fill them
    for (const field of data) {
      if (!field.value) continue;

      console.log(`➡️ Filling ${field.id} with '${field.value}'`);

      try {
        // Try multiple selector strategies
        const selector = `#${field.id}, [name="${field.id}"], [id*="${field.id}"]`;
        
        await page.waitForSelector(selector, { timeout: 2000 });
        
        const element = await page.$(selector);
        if (!element) continue;

        const tagName = await page.evaluate(el => el.tagName.toLowerCase(), element);
        const type = await page.evaluate(el => el.getAttribute("type"), element);

        if (tagName === "select") {
          await page.select(selector, field.value.toLowerCase());
        } else if (type === "checkbox") {
          const isChecked = await page.evaluate(el => (el as HTMLInputElement).checked, element);
          if (field.value === "true" && !isChecked) await element.click();
        } else {
          // Clear and type
          await element.click({ clickCount: 3 });
          await element.type(field.value, { delay: 50 }); // Typing delay looks cool
        }
      } catch (err) {
        console.warn(`❌ Failed to fill ${field.id}:`, err);
      }
    }

    // Don't close browser immediately so judges can see the result
    // await browser.close(); 

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("🔥 GhostFill Fatal Error:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}