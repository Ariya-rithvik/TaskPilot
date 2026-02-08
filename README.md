# GhostFill - AI-Powered Job Application Assistant

GhostFill is an advanced Next.js application powered by Tambo AI that automates job applications and provides intelligent job-skill matching analysis.

## 🎯 Key Features

### 💼 Job Matching Analysis
- **Match Score Calculation**: AI analyzes your skills against job requirements and provides a percentage match
- **Visual Indicators**: Green box for matched skills, red box for missing keywords
- **Smart Recommendations**: Personalized learning hints for skills you need to acquire
- **Career Guidance**: Honest feedback on readiness to apply

### 🚀 Auto-Fill Applications
- **Intelligent Form Filling**: Automatically extracts relevant information from job descriptions
- **Pre-populated Fields**: Cover letters and application details filled by AI
- **Smart Selectors**: Works with various HTML input types (text, email, select, checkbox, textarea)
- **Visual Confirmation**: Shows which fields are AI-generated for user review

### 📧 Email Confirmation
- **Application Tracking**: Confirmation emails with full application details sent to user
- **Correction Workflow**: Users can reply to email to update their information
- **Audit Trail**: Permanent record of applications submitted

### 🎓 Learning Paths
- **Skill Gap Analysis**: Identifies missing technical skills
- **Course Recommendations**: Suggests specific resources to learn required technologies
- **Timeline Estimates**: How long to prepare before applying

## Getting Started

### 1. Installation
```bash
npm install
npx tambo init
# or rename example.env.local to .env.local and add your API key from https://tambo.co/dashboard
```

### 2. Start Development Server
```bash
npm run dev
# Opens at http://localhost:3000
```

### 3. Access the Features
- **Chat Interface**: `http://localhost:3000/chat` - Main integration point
- **Job Application Portal**: `http://localhost:3000/jobs` - Dedicated job application assistant
- **Demo Site**: `http://localhost:3000/demo-site` - Test form for auto-fill

## 📚 Usage Examples

### Analyzing a Job Opportunity
```
Paste into the chat:

JOB: Senior React Developer at TechCorp
REQUIREMENTS: React, TypeScript, Next.js, Python, AWS, Docker

MY SKILLS: React (5 yrs), TypeScript, Next.js - no Python/AWS/Docker

Can you analyze if I should apply?
```

**Result**: 
- Match Score: ~60%
- Matched (Green): React, TypeScript, Next.js
- Missing (Red): Python, AWS, Docker
- Recommendations: Learning path for missing skills

### Applying to a Job
```
JOB DESCRIPTION: [paste full job posting]
MY INFO: Name, Email, Experience summary
```

**Result**:
- ✅ Application auto-filled
- 📧 Confirmation email sent
- ✏️ Option to make corrections

## 🏗️ Architecture

### Components
- **JobAnalyzer** (`src/components/tambo/job-analyzer.tsx`): Displays match analysis with visual indicators
- **JobApplicationForm** (`src/components/tambo/job-application-form.tsx`): Renders application with auto-filled fields
- **DraftForm** (`src/components/ghost/DraftForm.tsx`): Handles form submission and email confirmation

### Services
- **job-analyzer.ts** (`src/services/job-analyzer.ts`): 
  - `analyzeJobDescription()`: Compares user skills to job requirements
  - `sendConfirmationEmail()`: Sends application confirmation

### API Endpoints
- **POST `/api/fill`**: Auto-fills forms using Puppeteer
- **POST `/api/jobs/analyze`**: Analyzes job descriptions
- **POST `/api/jobs/send-confirmation`**: Sends confirmation emails

### Configuration
- **tambo.ts** (`src/lib/tambo.ts`): Registers components and tools with Tambo AI

## 🔧 Customizing

### Register New Components
Edit `src/lib/tambo.ts`:
```tsx
export const components: TamboComponent[] = [
  {
    name: "show_job_analyzer",
    description: "Shows job match analysis",
    component: JobAnalyzer,
    propsSchema: z.object({
      jobTitle: z.string(),
      matchScore: z.number(),
      matchedKeywords: z.array(z.string()),
      missingKeywords: z.array(z.string()),
      recommendations: z.array(z.string()),
    }),
  },
  // Add more components here
];
```

### Add More Tools
Current tools are defined in `src/lib/tambo.ts`. Extend with additional job analysis capabilities:
```tsx
export const tools: TamboTool[] = [
  {
    name: "analyzeSalaryRange",
    description: "Get salary data for job roles",
    // ... tool configuration
  },
];
```

### Customize Job Requirements Database
Edit `src/services/job-analyzer.ts` to:
- Add more technology keywords
- Modify skill matching logic
- Update learning recommendations
- Integrate with real job boards API

## 📖 Documentation

- **[Job Application Guide](src/components/tambo/JOB_APPLICATION_GUIDE.md)** - Detailed usage patterns for AI
- **[Examples](src/components/tambo/EXAMPLES.md)** - Real-world examples and test cases
- **[Tambo Docs](https://docs.tambo.co)** - Official Tambo AI documentation
- **[CLAUDE.md](CLAUDE.md)** - Development guidance for AI-assisted coding

## 🔐 Security

- Email functionality is stubbed (logs to console) - integrate with SendGrid, AWS SES, or Nodemailer in production
- Form data is not persisted - integrate with database for audit trails
- API endpoints validate input before processing
- Puppeteer runs in headless mode (can be toggled to headless: true for production)

## 🚀 Future Enhancements

- [ ] Real email integration (SendGrid/AWS SES)
- [ ] Resume parsing and analysis
- [ ] Bulk job board scraping
- [ ] Application status tracking dashboard
- [ ] Interview preparation with role-specific tips
- [ ] Salary negotiation guidance
- [ ] LinkedIn profile optimization
- [ ] Automated follow-up emails

## 📂 Project Structure

```
src/
├── app/
│   ├── jobs/                           # Job application portal
│   ├── chat/                           # Main chat interface
│   ├── api/
│   │   ├── fill/                       # Form auto-fill endpoint
│   │   └── jobs/
│   │       ├── analyze/                # Job analysis API
│   │       └── send-confirmation/      # Email endpoint
│   └── demo-site/                      # Test form
├── components/
│   ├── tambo/
│   │   ├── job-analyzer.tsx            # Match score display
│   │   ├── job-application-form.tsx    # Application form
│   │   ├── JOB_APPLICATION_GUIDE.md    # AI usage guide
│   │   └── EXAMPLES.md                 # Test examples
│   └── ghost/
│       └── DraftForm.tsx               # Form submission
├── lib/
│   └── tambo.ts                        # Component registration
└── services/
    └── job-analyzer.ts                 # Analysis logic
```

## 🛠️ Tech Stack

- **Next.js 15** with App Router
- **React 19** with TypeScript
- **Tailwind CSS v4** for styling
- **Tambo AI** for generative UI
- **Puppeteer** for form automation
- **Zod** for schema validation
- **Recharts** for data visualization

## 🤝 Contributing

To contribute:
1. Make changes to components or services
2. Test with `npm run dev`
3. Run linting with `npm run lint`
4. Submit PR with description

## 📝 License

MIT

---

**Made with ❤️ using Tambo AI**

For help with Tambo AI, visit [tambo.co](https://tambo.co)
