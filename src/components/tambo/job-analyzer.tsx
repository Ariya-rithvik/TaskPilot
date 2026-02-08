"use client";

import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import React from "react";

interface JobAnalyzerProps {
  jobTitle?: string;
  matchScore?: number;
  matchedKeywords?: string[];
  missingKeywords?: string[];
  recommendations?: string[];
  userSkills?: string[];
}

export function JobAnalyzer({
  jobTitle = "Software Developer",
  matchScore = 75,
  matchedKeywords = ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  missingKeywords = ["Python", "AWS", "Docker"],
  recommendations = [
    "Learn Python basics - highly requested in job postings",
    "Get AWS certification - in-demand cloud skill",
    "Complete Docker course - essential for DevOps roles",
    "Build a portfolio project with these technologies"
  ],
  userSkills = []
}: JobAnalyzerProps) {
  const scoreColor = matchScore >= 80 ? "text-green-600" : matchScore >= 60 ? "text-yellow-600" : "text-red-600";
  const bgColor = matchScore >= 80 ? "bg-green-50" : matchScore >= 60 ? "bg-yellow-50" : "bg-red-50";
  const borderColor = matchScore >= 80 ? "border-green-300" : matchScore >= 60 ? "border-yellow-300" : "border-red-300";

  return (
    <div className={`p-6 rounded-xl border-2 ${borderColor} ${bgColor} font-sans`}>
      {/* Header with Title */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-2">
          <TrendingUp className="w-6 h-6" />
          Job Match Analysis
        </h2>
        <p className="text-gray-600">{jobTitle}</p>
      </div>

      {/* Match Score Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-bold text-gray-700">Match Score</label>
          <span className={`text-2xl font-bold ${scoreColor}`}>{matchScore}%</span>
        </div>
        <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              matchScore >= 80 ? "bg-green-600" : matchScore >= 60 ? "bg-yellow-600" : "bg-red-600"
            }`}
            style={{ width: `${matchScore}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {matchScore >= 80
            ? "Excellent match! Apply now."
            : matchScore >= 60
            ? "Good match. Consider applying and learning missing skills."
            : "Partial match. Focus on learning key skills first."}
        </p>
      </div>

      {/* Matched Keywords */}
      <div className="mb-6">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          Your Matched Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {matchedKeywords.length > 0 ? (
            matchedKeywords.map((keyword, idx) => (
              <span key={idx} className="px-3 py-1 bg-green-200 text-green-800 text-sm rounded-full font-medium">
                ✓ {keyword}
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-500 italic">No matched skills found</p>
          )}
        </div>
      </div>

      {/* Missing Keywords - Critical Section */}
      {missingKeywords.length > 0 && (
        <div className="mb-6 p-4 bg-red-100 border-2 border-red-400 rounded-lg">
          <h3 className="font-bold text-red-800 flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5" />
            Missing Keywords (Learn These Before Applying)
          </h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {missingKeywords.map((keyword, idx) => (
              <span key={idx} className="px-3 py-1 bg-red-300 text-red-900 text-sm rounded-full font-bold">
                ✗ {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 mb-3">🎯 Learning Recommendations</h3>
          <div className="space-y-2">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="flex gap-3 p-3 bg-white rounded-lg border border-gray-200">
                <span className="text-blue-600 font-bold flex-shrink-0">{idx + 1}.</span>
                <p className="text-gray-700 text-sm">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="mt-6 pt-6 border-t border-gray-300">
        {matchScore >= 70 ? (
          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95">
            Apply Now with GhostFill ✨
          </button>
        ) : (
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95">
            Learn Skills First, Then Apply 📚
          </button>
        )}
      </div>
    </div>
  );
}
