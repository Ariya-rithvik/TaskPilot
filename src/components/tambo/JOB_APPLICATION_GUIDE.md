# Job Application Auto-Fill Guide

## Overview

GhostFill's Job Application Module is designed to help users:
1. **Analyze** job requirements against their skills
2. **Get Match Scores** showing skill alignment (with visual indicator)
3. **Learn** what skills are missing with recommendations
4. **Auto-Fill** job applications with relevant information
5. **Apply** to multiple jobs efficiently

## AI Component Usage Pattern

### Step 1: Analyze Job Description

When a user provides a job posting:

1. Extract the job title and company name
2. Extract required skills/keywords
3. Ask user about their background and experience
4. Compare user skills with job requirements
5. Render `show_job_analyzer` component with:
   - `jobTitle`: Job position name
   - `matchScore`: Percentage (0-100)
   - `matchedKeywords`: Skills user has (green box)
   - `missingKeywords`: Skills user lacks (red box)
   - `recommendations`: How to learn missing skills

**Example:**
```
Job: Senior React Developer at TechCorp
User Skills: React, TypeScript, Next.js, Tailwind CSS
Job Requirements: React, TypeScript, Next.js, Tailwind CSS, Python, AWS, Docker

Match Score Calculation:
- Matched: 4 out of 7 skills = 57%
- Show Python, AWS, Docker in missing keywords (red)
- Provide specific learning recommendations
```

### Step 2: Auto-Fill Application Form

After analysis, if match score ≥ 70%, guide user through application:

1. Render `show_job_application_form` component
2. Pre-fill fields based on extracted data:
   - `full_name`: From user profile
   - `email`: From user profile
   - `cover_letter`: Generated based on job requirements
   - Other fields: Auto-derived from job posting
3. Mark AI-generated fields with `aiGenerated: true`
4. Set `needsReview: true` for fields needing user attention

**Example Form Fields:**
```
[
  { id: "full_name", label: "Full Name", value: "John Doe", required: true },
  { id: "email", label: "Email", value: "john@example.com", required: true },
  { id: "cover_letter", label: "Cover Letter", value: "Generated text...", aiGenerated: true, needsReview: true },
  { id: "phone", label: "Phone", value: "", required: false },
  { id: "agree_to_terms", label: "I agree to terms", value: "false", required: true, type: "checkbox" }
]
```

### Step 3: Send Confirmation Email

After user submits application:

1. Call `/api/jobs/send-confirmation` endpoint
2. Include: email, jobTitle, companyName, applicationData
3. Email contains:
   - Application summary
   - All submitted data
   - Option to reply with corrections

**Implementation in Component:**
```typescript
const response = await fetch("/api/jobs/send-confirmation", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: userEmail,
    jobTitle: "Senior React Developer",
    companyName: "TechCorp",
    applicationData: { name: "John", experience: "5 years", ... }
  })
});
```

## Component Reference

### JobAnalyzer Component

**Props:**
- `jobTitle` (string): Job position title
- `matchScore` (number): 0-100 percentage
- `matchedKeywords` (string[]): User's matching skills
- `missingKeywords` (string[]): User's missing skills
- `recommendations` (string[]): Learning hints
- `userSkills` (string[]): Optional user skill list

**Visual Feedback:**
- Green box: Matched skills (shows ✓)
- Red box: Missing keywords with warning icon
- Progress bar: Matches match score percentage
- Action button: "Apply Now" if score ≥ 70%, "Learn First" if lower

### JobApplicationForm Component

**Props:**
- `jobTitle` (string): Job being applied for
- `companyName` (string): Company name
- `fields` (JobApplicationField[]): Form fields
- `onSubmit` (function): Callback when submitted

**Field Properties:**
```typescript
interface JobApplicationField {
  id: string;              // Unique identifier
  label: string;           // Display label
  type: "text" | "email" | "textarea" | "select" | "checkbox";
  value: string;           // Current value
  required: boolean;       // Is required?
  options?: string[];      // For select fields
  aiGenerated?: boolean;   // Was AI-generated?
  needsReview?: boolean;   // Needs user review?
}
```

**Features:**
- Yellow highlight on AI-generated fields
- Blue notice banner explaining AI-generated content
- Email confirmation field (required)
- Form validation before submit
- Success screen after submission

## Use Case Scenarios

### Scenario 1: Entry-Level Developer Applying

1. User provides: "Fresh grad with React and JavaScript"
2. Job: "Senior React Developer (7+ years required)"
3. AI should:
   - Show low match score (30-40%)
   - Highlight React as matched skill
   - List missing: "7 years experience, TypeScript, Node.js, Database, Testing, CI/CD"
   - Recommend: "Build portfolio projects, learn TypeScript, contribute to open source"
   - Suggest: "Learn these skills first before applying"

### Scenario 2: Junior Developer Matching Well

1. User: "2 years React, knows Next.js and TypeScript"
2. Job: "React Developer (2 years required)"
3. AI should:
   - Show high match score (85%)
   - Display all matched skills
   - Note: "Python and AWS not required for this role"
   - Auto-fill and recommend applying
   - Ask for confirmation before applying

### Scenario 3: Career Changer

1. User: "10 years backend, wants to transition to React"
2. Job: "Full Stack Developer (React + Python required)"
3. AI should:
   - Show medium match (50%)
   - Highlight transferable skills
   - Focus: "Learn React fundamentals and modern tooling"
   - Offer: "Apply with current experience + willingness to learn"

## Best Practices for AI Prompt Engineering

When using these components, follow this pattern:

```
1. ASK → Extract user background and skills
2. ANALYZE → Call analyzeJobDescription function
3. SHOW → Render JobAnalyzer component
4. EDUCATE → Mention learning resources for missing skills
5. OFFER → Ask if user wants to apply
6. FORM → Show JobApplicationForm if user agrees
7. CONFIRM → Show success screen after submission
8. NEXT → Offer to analyze another job
```

## Error Handling

- **Invalid email**: Show warning before sending
- **Missing fields**: Highlight required fields in red
- **Submission failure**: Show retry option with error message
- **API errors**: Log and show user-friendly message

## Future Enhancements

- [ ] Integration with actual email service (SendGrid, AWS SES)
- [ ] Resume upload and parsing
- [ ] Bulk job analysis from job board
- [ ] Automatic job alerts based on user skills
- [ ] Track applications and follow-ups
- [ ] ML-powered skill gap analysis
- [ ] Interview preparation tips based on job requirements
