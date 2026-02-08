"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TestFillPage() {
  const [status, setStatus] = useState("ready");
  const router = useRouter();

  const testAutofill = () => {
    setStatus("testing");
    
    // Create test data
    const testFields = [
      { id: "full_name", value: "Test User" },
      { id: "email_addr", value: "test@example.com" },
      { id: "job_role", value: "developer" },
      { id: "cover_letter", value: "This is a test cover letter" },
      { id: "terms_check", value: "true" }
    ];

    console.log("📧 Sending test data to /jobs:", testFields);

    // Save to localStorage so /jobs page can read it
    localStorage.setItem('autoFillData', JSON.stringify(testFields));
    
    setStatus("success: Redirecting to /jobs...");
    
    // Redirect to jobs page
    setTimeout(() => {
      router.push('/jobs');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold mb-2">🧪 Test Auto-Fill</h1>
        <p className="text-gray-600 mb-6">Test the form auto-fill system</p>

        <div className="bg-gray-50 rounded-lg p-4 mb-6 border-l-4 border-blue-500">
          <h3 className="font-bold text-sm mb-2">📋 Test Data:</h3>
          <ul className="text-xs text-gray-700 space-y-1">
            <li>✓ Name: Test User</li>
            <li>✓ Email: test@example.com</li>
            <li>✓ Role: developer</li>
            <li>✓ Cover Letter: Test letter</li>
            <li>✓ Terms: Agreed</li>
          </ul>
        </div>

        <button
          onClick={testAutofill}
          disabled={status !== "ready"}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg mb-4 transition-colors"
        >
          {status === "testing" ? "Testing..." : "Run Test"}
        </button>

        <div className={`p-3 rounded-lg text-sm font-mono text-center ${
          status.includes("error") ? "bg-red-50 text-red-700" :
          status.includes("success") ? "bg-green-50 text-green-700" :
          "bg-gray-100 text-gray-700"
        }`}>
          {status}
        </div>

        <div className="mt-6 pt-6 border-t text-xs text-gray-500 space-y-2">
          <p><strong>How it works:</strong></p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Click "Run Test" button above</li>
            <li>Data saved to browser storage</li>
            <li>Auto-redirects to /jobs page</li>
            <li>Form fills automatically ✨</li>
          </ol>
          <p className="mt-3 pt-3 border-t"><strong>With agent:</strong></p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Open chat at /chat</li>
            <li>Agent extracts job form data</li>
            <li>Shows preview in DraftForm</li>
            <li>Click "Confirm & Auto-Fill"</li>
            <li>Form auto-fills on /jobs ✅</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
