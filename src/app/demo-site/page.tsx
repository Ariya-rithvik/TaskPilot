"use client";
import { useState, FormEvent } from "react";

export default function DemoSite() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full border border-green-100">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎉</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Application Received!</h1>
          <p className="text-gray-600">Welcome to the team, Ariya.</p>
          <button onClick={() => setSubmitted(false)} className="mt-6 text-green-600 underline">Reset Form</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full border border-gray-200">
        <div className="mb-8 border-b pb-4">
          <h1 className="text-2xl font-bold text-gray-900">🚀 FutureStack Registration</h1>
          <p className="text-gray-500">Apply for the 2026 Developer Summit</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              id="full_name" // <--- TARGET ID
              name="full_name"
              type="text" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="e.g. Jane Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              id="email_addr" // <--- TARGET ID
              name="email_addr"
              type="email" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="jane@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Role</label>
            <select 
              id="job_role" // <--- TARGET ID
              name="job_role"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="">Select a role...</option>
              <option value="student">Student</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
            </select>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <input 
              id="terms_check" // <--- TARGET ID
              name="terms"
              type="checkbox" 
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <label htmlFor="terms_check" className="text-sm text-gray-600">
              I agree to the <span className="text-blue-600 underline">Terms & Conditions</span>
            </label>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95 shadow-md"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}