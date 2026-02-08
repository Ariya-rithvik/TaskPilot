"use client";

import { useState } from "react";
import { MessageThreadFull } from "@/components/tambo/message-thread-full";
import { useMcpServers } from "@/components/tambo/mcp-config-modal";
import { components, tools } from "@/lib/tambo";
import { TamboProvider } from "@tambo-ai/react";
import { AlertCircle, Zap } from "lucide-react";
import { DraftForm } from "@/components/ghost/DraftForm";

/**
 * Home page component that renders the Tambo chat interface.
 * Falls back to mock agent if API key is missing.
 */
export default function Home() {
  const mcpServers = useMcpServers();
  const [showMockAgent, setShowMockAgent] = useState(!process.env.NEXT_PUBLIC_TAMBO_API_KEY);
  const [draftFormData, setDraftFormData] = useState<any>(null);

  // If showing mock agent
  if (showMockAgent) {
    return (
      <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Zap className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">GhostFill Chat</h1>
                <p className="text-xs text-gray-500">
                  {!process.env.NEXT_PUBLIC_TAMBO_API_KEY
                    ? "Mock Mode (Demo)"
                    : "Connected to Tambo AI"}
                </p>
              </div>
            </div>
            {!process.env.NEXT_PUBLIC_TAMBO_API_KEY && (
              <button
                onClick={() => setShowMockAgent(false)}
                className="text-xs px-3 py-1 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition"
              >
                Try Real Mode
              </button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Chat Section */}
          <div className="flex-1 flex flex-col border-r border-gray-200 bg-white">
            <div className="flex-1 overflow-y-auto p-6">
              {draftFormData ? (
                <div className="max-w-2xl mx-auto">
                  <button
                    onClick={() => setDraftFormData(null)}
                    className="text-blue-600 hover:text-blue-800 font-semibold mb-4 flex items-center gap-2"
                  >
                    ← Back to Chat
                  </button>
                  <DraftForm
                    {...draftFormData}
                    onSubmitSuccess={(email, data) => {
                      alert(
                        `✅ Form submitted successfully!\nEmail sent to: ${email}`
                      );
                      setDraftFormData(null);
                    }}
                  />
                </div>
              ) : (
                <>
                  <div className="max-w-2xl mx-auto space-y-4">
                    {/* Info Box */}
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <div className="flex gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-blue-900">
                          <p className="font-semibold mb-1">Mock Agent Mode</p>
                          <p className="mb-3">
                            This demo simulates AI job analysis. Try these prompts:
                          </p>
                          <ul className="space-y-1 ml-4">
                            <li>
                              • "Analyze this React developer job posting..."
                            </li>
                            <li>• "Extract form fields for TechCorp application"</li>
                            <li>• "Fill the job application form"</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Mock Chat Messages */}
                    <div className="space-y-4 mt-8">
                      <div className="bg-gray-100 rounded-lg p-4 max-w-xs">
                        <p className="text-sm text-gray-800">
                          Hi! I can help you fill job application forms. What job
                          are you applying for?
                        </p>
                      </div>

                      <div className="bg-blue-100 rounded-lg p-4 max-w-xs ml-auto">
                        <p className="text-sm text-gray-800">
                          Frontend Developer at TechCorp
                        </p>
                      </div>

                      <div className="bg-gray-100 rounded-lg p-4 max-w-sm">
                        <p className="text-sm text-gray-800 mb-3">
                          Great! Let me analyze that position and prepare the
                          form...
                        </p>
                        <button
                          onClick={() =>
                            setDraftFormData({
                              targetUrl: "/jobs",
                              jobTitle: "Frontend Developer",
                              companyName: "TechCorp Inc",
                              matchScore: 92,
                              matchedKeywords: ["React", "TypeScript", "Tailwind"],
                              missingKeywords: ["GraphQL"],
                              recommendations: [
                                "Highlight React experience",
                                "Mention TypeScript projects",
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
                                    "I am excited to apply for the Frontend Developer position. With my React and TypeScript experience...",
                                  isUnsure: false,
                                },
                                {
                                  id: "terms_check",
                                  label: "Agree to Terms",
                                  value: "true",
                                  isUnsure: false,
                                },
                              ],
                            })
                          }
                          className="text-xs bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition"
                        >
                          Click here to see form
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Input Area */}
            {!draftFormData && (
              <div className="border-t border-gray-200 p-4 bg-gray-50">
                <div className="max-w-2xl mx-auto">
                  <input
                    type="text"
                    placeholder="Type a job description or click above..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Side Panel: Job Analysis */}
          {draftFormData && (
            <div className="w-80 bg-gradient-to-b from-blue-50 to-indigo-50 p-6 overflow-y-auto border-l border-gray-200">
              <h3 className="font-bold text-lg mb-4">📊 Analysis</h3>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-1">
                    Position
                  </p>
                  <p className="text-sm font-semibold">
                    {draftFormData.jobTitle}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-1">
                    Match Score
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{
                        width: `${draftFormData.matchScore}%`,
                      }}
                    ></div>
                  </div>
                  <p className="text-sm font-bold mt-1">
                    {draftFormData.matchScore}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-2">
                    Matched Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {draftFormData.matchedKeywords?.map((kw: string) => (
                      <span
                        key={kw}
                        className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded"
                      >
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase mb-2">
                    Missing
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {draftFormData.missingKeywords?.map((kw: string) => (
                      <span
                        key={kw}
                        className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded"
                      >
                        ⚠ {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Real Tambo Mode
  return (
    <TamboProvider
      apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
      components={components}
      tools={tools}
      tamboUrl={process.env.NEXT_PUBLIC_TAMBO_URL}
      mcpServers={mcpServers}
    >
      <div className="h-screen">
        <MessageThreadFull className="max-w-4xl mx-auto" />
      </div>
    </TamboProvider>
  );
}
