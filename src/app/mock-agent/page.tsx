"use client";

import { useState } from "react";
import { DraftForm } from "@/components/ghost/DraftForm";
import { Send, Zap } from "lucide-react";

export default function MockAgentPage() {
  const [jobPosting, setJobPosting] = useState("");
  const [draftFormData, setDraftFormData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState("");

  const handleExtract = async () => {
    if (!jobPosting.trim()) {
      alert("Please paste a job posting");
      return;
    }

    setIsProcessing(true);
    setStatus("🤖 AI Agent analyzing job posting...");

    // Simulate AI processing time
    await new Promise((r) => setTimeout(r, 1500));

    // Mock AI extraction - in real scenario, this would call actual AI
    const mockExtractedData = {
      targetUrl: "/jobs",
      jobTitle: "Frontend Developer",
      companyName: "TechCorp Inc",
      matchScore: 92,
      matchedKeywords: ["React", "TypeScript", "Tailwind"],
      missingKeywords: ["GraphQL"],
      recommendations: [
        "Highlight React experience",
        "Mention TypeScript projects",
        "Add portfolio link",
      ],
      fields: [
        {
          id: "full_name",
          label: "Full Name",
          value: "Your Name",
          isUnsure: false,
        },
        {
          id: "email_addr",
          label: "Email Address",
          value: "your.email@example.com",
          isUnsure: false,
        },
        {
          id: "job_role",
          label: "Job Role",
          value: "developer",
          isUnsure: false,
          options: ["student", "developer", "designer"],
        },
        {
          id: "cover_letter",
          label: "Cover Letter",
          value:
            "I am excited to apply for the Frontend Developer position at TechCorp. With my experience in React and TypeScript, I believe I can make a significant contribution to your team.",
          isUnsure: false,
        },
        {
          id: "terms_check",
          label: "Agree to Terms",
          value: "true",
          isUnsure: false,
        },
      ],
    };

    setDraftFormData(mockExtractedData);
    setStatus("✅ Agent completed analysis! Review the data below.");
  };

  // If DraftForm is shown, render it
  if (draftFormData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => {
                setDraftFormData(null);
                setJobPosting("");
                setStatus("");
              }}
              className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
            >
              ← Back to Agent
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* Left: Job Analysis */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">📊 Analysis Results</h3>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Position
                  </p>
                  <p className="text-lg font-semibold">
                    {draftFormData.jobTitle} @ {draftFormData.companyName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Match Score
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${draftFormData.matchScore}%`,
                        }}
                      ></div>
                    </div>
                    <span className="font-bold text-lg">
                      {draftFormData.matchScore}%
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-2">
                    Matched Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {draftFormData.matchedKeywords.map((kw: string) => (
                      <span
                        key={kw}
                        className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full"
                      >
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-2">
                    Missing Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {draftFormData.missingKeywords.map((kw: string) => (
                      <span
                        key={kw}
                        className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full"
                      >
                        ⚠ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-2">
                    Recommendations
                  </p>
                  <ul className="text-sm space-y-1 text-gray-700">
                    {draftFormData.recommendations.map((rec: string) => (
                      <li key={rec}>💡 {rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Draft Form */}
            <DraftForm
              targetUrl={draftFormData.targetUrl}
              fields={draftFormData.fields}
              jobTitle={draftFormData.jobTitle}
              companyName={draftFormData.companyName}
              matchScore={draftFormData.matchScore}
              matchedKeywords={draftFormData.matchedKeywords}
              missingKeywords={draftFormData.missingKeywords}
              recommendations={draftFormData.recommendations}
              onSubmitSuccess={(email, data) => {
                alert(`Form submitted successfully!\nEmail sent to: ${email}`);
                setDraftFormData(null);
                setJobPosting("");
                setStatus("");
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Show the agent input form
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">🤖 Mock AI Agent</h1>
            <p className="text-gray-600 text-sm">
              For hackathon demo without real API
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
          <p className="text-sm text-blue-900">
            <strong>Demo Mode:</strong> This agent simulates AI analysis. In
            production, it would extract real data from job postings.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Job Posting (Paste any job description)
            </label>
            <textarea
              value={jobPosting}
              onChange={(e) => setJobPosting(e.target.value)}
              placeholder='Paste a job posting here and the AI will extract the data...

Example:
"We are hiring a Frontend Developer with 3+ years of React experience. Must know TypeScript and Tailwind CSS..."'
              className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none h-40 text-sm"
            />
          </div>

          <button
            onClick={handleExtract}
            disabled={isProcessing || !jobPosting.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin">⚙️</div>
                Analyzing...
              </>
            ) : (
              <>
                <Send size={18} />
                Extract & Fill Form
              </>
            )}
          </button>

          {status && (
            <div
              className={`p-4 rounded-lg text-sm font-medium ${
                status.includes("✅")
                  ? "bg-green-50 text-green-700"
                  : "bg-blue-50 text-blue-700"
              }`}
            >
              {status}
            </div>
          )}
        </div>

        <div className="mt-8 pt-8 border-t">
          <h3 className="font-bold text-gray-800 mb-3">📋 How It Works:</h3>
          <ol className="text-sm text-gray-600 space-y-2">
            <li>1. Paste any job posting above</li>
            <li>2. Agent extracts key info (simulated)</li>
            <li>3. Data populates in the DraftForm</li>
            <li>4. Click "Confirm & Auto-Fill" to fill /jobs form</li>
            <li>5. Form auto-fills and you submit</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
