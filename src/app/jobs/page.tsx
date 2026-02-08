"use client";

import { useEffect, useRef, useState } from "react";
// Ensure this path matches your project structure
import { MessageThreadFull } from "@/components/tambo/message-thread-full";
import { components, tools } from "@/lib/tambo";
import { TamboProvider } from "@tambo-ai/react";

// Add type definition so TypeScript doesn't complain
declare global {
  interface Window {
    fillMyForm: (fields: any[]) => void;
  }
}

export default function JobsPage() {
  const mcpServers: never[] = []; 
  const formRef = useRef<HTMLDivElement>(null);
  
  const [formValues, setFormValues] = useState({
    full_name: "",
    email_addr: "",
    job_role: "",
    cover_letter: "",
    terms_check: false
  });

  // 👂 THE GLOBAL LISTENER (Bulletproof)
  useEffect(() => {
    // Define the global function
    window.fillMyForm = (fields: any[]) => {
      console.log("🔥 GLOBAL FUNCTION TRIGGERED:", fields);
      
      const newValues = { ...formValues }; // Start with current state
      
      fields.forEach((f: any) => {
        if (f.id === "full_name") {
          newValues.full_name = f.value;
          const el = document.getElementById("full_name") as HTMLInputElement;
          if (el) el.value = f.value;
        }
        if (f.id === "email_addr") {
          newValues.email_addr = f.value;
          const el = document.getElementById("email_addr") as HTMLInputElement;
          if (el) el.value = f.value;
        }
        if (f.id === "job_role") {
          const role = f.value?.toLowerCase() || "";
          newValues.job_role = role;
          const el = document.getElementById("job_role") as HTMLSelectElement;
          if (el) el.value = role;
        }
        if (f.id === "cover_letter") {
          newValues.cover_letter = f.value;
          const el = document.getElementById("cover_letter") as HTMLTextAreaElement;
          if (el) el.value = f.value;
        }
        if (f.id === "terms_check") {
          const checked = f.value === "true" || f.value === true;
          newValues.terms_check = checked;
          const el = document.getElementById("terms_check") as HTMLInputElement;
          if (el) el.checked = checked;
        }
      });

      // Update State
      setFormValues(newValues);

      // Flash Effect
      if (formRef.current) {
        formRef.current.style.backgroundColor = "#fff9c4"; // Flash Yellow
        setTimeout(() => {
          if (formRef.current) formRef.current.style.backgroundColor = "white";
        }, 800);
      }
      
      console.log("✅ Form filled:", newValues);
    };

    // Cleanup
    return () => {
      // @ts-ignore
      delete window.fillMyForm;
    };
  }, []);

  // 📱 CHECK LOCALSTORAGE FOR AUTO-FILL DATA
  useEffect(() => {
    const autoFillData = localStorage.getItem('autoFillData');
    if (autoFillData) {
      try {
        const fields = JSON.parse(autoFillData);
        console.log("📦 Found auto-fill data in localStorage:", fields);
        
        // Call fillMyForm with the data
        if (window.fillMyForm) {
          window.fillMyForm(fields);
          localStorage.removeItem('autoFillData'); // Clean up
        }
      } catch (error) {
        console.error("Failed to parse auto-fill data:", error);
      }
    }
  }, []);

  return (
    <TamboProvider
      apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
      components={components}
      tools={tools}
      mcpServers={mcpServers}
    >
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        
        {/* LEFT: Agent */}
        <div className="w-1/2 border-r bg-white flex flex-col h-full">
          <div className="p-4 border-b bg-gray-50">
            <h1 className="font-bold text-gray-700">🤖 AutoPilot Agent</h1>
          </div>
          <div className="flex-1 overflow-hidden relative">
             <MessageThreadFull />
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="w-1/2 p-10 bg-gray-100 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-xl max-w-lg mx-auto" ref={formRef}>
            <div className="mb-6 border-b pb-4">
              <h2 className="text-2xl font-bold">📝 Job Application</h2>
              <p className="text-sm text-gray-500">Target URL: /jobs</p>
            </div>
            
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700">Full Name</label>
                <input 
                  id="full_name" 
                  className="w-full p-2 border rounded" 
                  value={formValues.full_name}
                  onChange={(e) => setFormValues({...formValues, full_name: e.target.value})}
                  placeholder="Waiting for agent..." 
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Email</label>
                <input 
                  id="email_addr" 
                  className="w-full p-2 border rounded" 
                  value={formValues.email_addr}
                  onChange={(e) => setFormValues({...formValues, email_addr: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Role</label>
                <select 
                  id="job_role" 
                  className="w-full p-2 border rounded"
                  value={formValues.job_role}
                  onChange={(e) => setFormValues({...formValues, job_role: e.target.value})}
                >
                  <option value="">Select...</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="student">Student</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Cover Letter</label>
                <textarea 
                  id="cover_letter" 
                  className="w-full p-2 border rounded h-32" 
                  value={formValues.cover_letter}
                  onChange={(e) => setFormValues({...formValues, cover_letter: e.target.value})}
                />
              </div>

              <div className="flex items-center gap-2">
                <input 
                  id="terms_check" type="checkbox" 
                  checked={formValues.terms_check}
                  onChange={(e) => setFormValues({...formValues, terms_check: e.target.checked})}
                />
                <label className="text-sm">I agree to terms</label>
              </div>

              <button type="button" className="w-full bg-blue-600 text-white font-bold py-3 rounded">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </TamboProvider>
  );
}