"use client";

import { CheckCircle, SendIcon, AlertTriangle } from "lucide-react";
import React, { useState } from "react";

interface JobApplicationField {
  id: string;
  label: string;
  type: "text" | "email" | "textarea" | "select" | "checkbox";
  value: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
  aiGenerated?: boolean;
  needsReview?: boolean;
}

interface JobApplicationFormProps {
  jobTitle?: string;
  companyName?: string;
  fields?: JobApplicationField[];
  onSubmit?: (data: Record<string, string>, email: string) => Promise<void>;
}

export function JobApplicationForm({
  jobTitle = "Software Developer",
  companyName = "Tech Company",
  fields: initialFields = [],
  onSubmit,
}: JobApplicationFormProps) {
  const [fields, setFields] = useState<JobApplicationField[]>(
    initialFields.length > 0
      ? initialFields
      : [
          { id: "full_name", label: "Full Name", type: "text", value: "", required: true, placeholder: "Your full name" },
          { id: "email", label: "Email Address", type: "email", value: "", required: true, placeholder: "your@email.com" },
          { id: "phone", label: "Phone Number", type: "text", value: "", required: false, placeholder: "+1 (555) 000-0000" },
          { id: "cover_letter", label: "Cover Letter", type: "textarea", value: "", required: true, placeholder: "Tell us why you're interested..." },
          { id: "experience_years", label: "Years of Experience", type: "text", value: "", required: true, placeholder: "e.g., 5" },
          { id: "agree_to_terms", label: "I agree to the terms and conditions", type: "checkbox", value: "false", required: true },
        ]
  );

  const [status, setStatus] = useState<"editing" | "sending" | "success">("editing");
  const [confirmEmail, setConfirmEmail] = useState("");

  const handleFieldChange = (id: string, newValue: string) => {
    setFields(prev =>
      prev.map(f =>
        f.id === id ? { ...f, value: newValue, aiGenerated: false, needsReview: false } : f
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const missingFields = fields.filter(f => f.required && (!f.value || f.value === "false"));
    if (missingFields.length > 0) {
      alert(`Please fill in: ${missingFields.map(f => f.label).join(", ")}`);
      return;
    }

    if (!confirmEmail) {
      alert("Please enter your email address for confirmation");
      return;
    }

    setStatus("sending");

    try {
      const formData: Record<string, string> = {};
      fields.forEach(f => {
        formData[f.id] = f.value;
      });

      if (onSubmit) {
        await onSubmit(formData, confirmEmail);
      }

      // Simulate email sending
      await new Promise(resolve => setTimeout(resolve, 2000));

      setStatus("success");
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("editing");
      alert("Failed to submit application. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 bg-green-50 border-2 border-green-300 rounded-xl text-center max-w-2xl mx-auto">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-green-800 mb-2">Application Submitted! 🎉</h2>
        <p className="text-green-700 mb-4">
          Thank you for applying for <strong>{jobTitle}</strong> at <strong>{companyName}</strong>
        </p>
        <div className="bg-white p-4 rounded-lg border border-green-200 mb-4">
          <p className="text-sm text-gray-600 mb-2">Confirmation email sent to:</p>
          <p className="font-bold text-gray-800">{confirmEmail}</p>
        </div>
        <p className="text-green-700 text-sm mb-6">
          You can now review your application details at any time. If you'd like to make changes, just reply to your confirmation email.
        </p>
        <button
          onClick={() => setStatus("editing")}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-all"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  const aiGeneratedFields = fields.filter(f => f.aiGenerated || f.needsReview);

  return (
    <div className="max-w-2xl mx-auto p-6 font-sans">
      <div className="bg-white border-2 border-blue-300 rounded-xl shadow-lg p-6">
        {/* Header */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">Job Application Form</h2>
          <p className="text-gray-600">
            Applying for: <strong>{jobTitle}</strong> at <strong>{companyName}</strong>
          </p>
        </div>

        {/* AI Generated Fields Notice */}
        {aiGeneratedFields.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-300 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-blue-800 text-sm mb-1">✨ AI-Generated Fields</p>
                <p className="text-blue-700 text-sm">
                  These fields were auto-filled by AI based on the job description. Please review and correct any details.
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map(field => (
            <div
              key={field.id}
              className={`p-4 rounded-lg border-2 ${
                field.aiGenerated || field.needsReview
                  ? "border-yellow-400 bg-yellow-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between items-center">
                <span>
                  {field.label}
                  {field.required && <span className="text-red-600 ml-1">*</span>}
                </span>
                {field.aiGenerated && <span className="text-xs bg-yellow-300 text-yellow-900 px-2 py-1 rounded">AI Generated</span>}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  value={field.value}
                  onChange={e => handleFieldChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition min-h-[100px] ${
                    field.needsReview ? "border-yellow-400" : "border-gray-300"
                  }`}
                />
              ) : field.type === "checkbox" ? (
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={field.id}
                    checked={field.value === "true"}
                    onChange={e => handleFieldChange(field.id, e.target.checked ? "true" : "false")}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor={field.id} className="text-sm text-gray-700 cursor-pointer">
                    {field.label}
                  </label>
                </div>
              ) : field.type === "select" ? (
                <select
                  value={field.value}
                  onChange={e => handleFieldChange(field.id, e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${
                    field.needsReview ? "border-yellow-400" : "border-gray-300"
                  }`}
                >
                  <option value="">Select...</option>
                  {field.options?.map(opt => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={field.value}
                  onChange={e => handleFieldChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${
                    field.needsReview ? "border-yellow-400" : "border-gray-300"
                  }`}
                />
              )}
            </div>
          ))}

          {/* Email Confirmation Section */}
          <div className="p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Confirmation Email <span className="text-red-600">*</span>
            </label>
            <p className="text-xs text-gray-600 mb-2">
              We'll send your application details and a copy of your responses to this email.
            </p>
            <input
              type="email"
              value={confirmEmail}
              onChange={e => setConfirmEmail(e.target.value)}
              placeholder="confirmation@email.com"
              className="w-full p-3 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "sending"}
            className={`w-full font-bold py-3 rounded-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
              status === "sending"
                ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            {status === "sending" ? (
              <>
                <div className="animate-spin">⏳</div>
                Submitting...
              </>
            ) : (
              <>
                <SendIcon size={18} />
                Submit Application
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
