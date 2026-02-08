/**
 * Free LLM Integration Service
 * Supports: Groq, Deepseek, and other free LLM providers
 */

export interface LLMConfig {
  provider: "groq" | "deepseek" | "openai";
  apiKey: string;
  model: string;
}

export interface LLMResponse {
  text: string;
  tokens?: {
    input: number;
    output: number;
  };
}

/**
 * Get active LLM configuration from environment
 */
export function getActiveLLMConfig(): LLMConfig | null {
  // Priority order: Groq > Deepseek > OpenAI
  
  if (process.env.GROQ_API_KEY) {
    return {
      provider: "groq",
      apiKey: process.env.GROQ_API_KEY,
      model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
    };
  }

  if (process.env.DEEPSEEK_API_KEY) {
    return {
      provider: "deepseek",
      apiKey: process.env.DEEPSEEK_API_KEY,
      model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
    };
  }

  if (process.env.OPENAI_API_KEY) {
    return {
      provider: "openai",
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || "gpt-3.5-turbo",
    };
  }

  return null;
}

/**
 * Call LLM to enhance job application response
 */
export async function enhanceCoverLetter(
  jobDescription: string,
  userSignature: string,
  skills: string[]
): Promise<string> {
  const config = getActiveLLMConfig();

  if (!config) {
    console.warn("⚠️ No LLM API key configured. Using basic cover letter.");
    return generateBasicCoverLetter(userSignature, skills);
  }

  const prompt = `You are a professional cover letter writer. Based on the following job description and applicant profile, write a compelling cover letter.

JOB DESCRIPTION:
${jobDescription}

APPLICANT:
Name: ${userSignature}
Skills: ${skills.join(", ")}

Write a professional, concise cover letter (3-4 paragraphs) that highlights relevant skills and enthusiasm for the role. Make it specific to the job description.`;

  try {
    if (config.provider === "groq") {
      return await callGroqAPI(config, prompt);
    } else if (config.provider === "deepseek") {
      return await callDeeseekAPI(config, prompt);
    } else if (config.provider === "openai") {
      return await callOpenAIAPI(config, prompt);
    }
  } catch (error) {
    console.error(`❌ LLM API error (${config.provider}):`, error);
  }

  // Fallback to basic cover letter
  return generateBasicCoverLetter(userSignature, skills);
}

/**
 * Call Groq API (Free - Mixtral 8x7b)
 * https://console.groq.com
 */
async function callGroqAPI(config: LLMConfig, prompt: string): Promise<string> {
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq API call failed:", error);
    throw error;
  }
}

/**
 * Call Deepseek API (Free tier available)
 * https://platform.deepseek.com
 */
async function callDeeseekAPI(config: LLMConfig, prompt: string): Promise<string> {
  try {
    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error(`Deepseek API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "";
  } catch (error) {
    console.error("Deepseek API call failed:", error);
    throw error;
  }
}

/**
 * Call OpenAI API (Requires paid account)
 */
async function callOpenAIAPI(config: LLMConfig, prompt: string): Promise<string> {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "";
  } catch (error) {
    console.error("OpenAI API call failed:", error);
    throw error;
  }
}

/**
 * Generate basic cover letter (fallback)
 */
function generateBasicCoverLetter(name: string, skills: string[]): string {
  const skillsList = skills.slice(0, 5).join(", ");
  return `Dear Hiring Manager,

I am writing to express my strong interest in the position. With expertise in ${skillsList}, I am confident that my skills and experience align well with your requirements.

Throughout my professional journey, I have consistently delivered high-quality work and contributed to team success. I am particularly drawn to this opportunity because of your organization's commitment to innovation and excellence.

I would welcome the chance to discuss how my background and skills can contribute to your team's success. Thank you for considering my application.

Best regards,
${name}`;
}

/**
 * Enhance recommendations using LLM
 */
export async function enhanceRecommendations(
  missingSkills: string[],
  userExperience: string
): Promise<string[]> {
  if (missingSkills.length === 0) return [];

  const config = getActiveLLMConfig();

  if (!config) {
    console.warn("⚠️ No LLM API key configured. Using basic recommendations.");
    return generateBasicRecommendations(missingSkills);
  }

  const prompt = `You are a career advisor. Based on the missing skills and user experience, provide specific learning recommendations.

MISSING SKILLS:
${missingSkills.join(", ")}

USER EXPERIENCE:
${userExperience}

Provide 3-4 specific, actionable learning recommendations. Each recommendation should include:
1. What to learn
2. How long it takes
3. Relevant resources or courses

Format as a numbered list.`;

  try {
    if (config.provider === "groq") {
      const response = await callGroqAPI(config, prompt);
      return parseRecommendations(response);
    } else if (config.provider === "deepseek") {
      const response = await callDeeseekAPI(config, prompt);
      return parseRecommendations(response);
    } else if (config.provider === "openai") {
      const response = await callOpenAIAPI(config, prompt);
      return parseRecommendations(response);
    }
  } catch (error) {
    console.error(`❌ LLM enhancement failed:`, error);
  }

  return generateBasicRecommendations(missingSkills);
}

/**
 * Parse LLM response into recommendation array
 */
function parseRecommendations(response: string): string[] {
  // Split by newlines and filter
  const recommendations = response
    .split("\n")
    .map(line => line.trim())
    .filter(line => line && line.match(/^[\d]+\.|^[-*]/)) // Numbered or bulleted
    .map(line => line.replace(/^[\d]+\.|^[-*]\s*/, "").trim()) // Remove bullets/numbers
    .filter(line => line.length > 10);

  return recommendations.length > 0 ? recommendations : generateBasicRecommendations([]);
}

/**
 * Generate basic recommendations (fallback)
 */
function generateBasicRecommendations(skills: string[]): string[] {
  const keywordMap: Record<string, string> = {
    python: "Learn Python basics and popular libraries like Django, Flask, or FastAPI - 4-6 weeks",
    aws: "Get AWS certification through A Cloud Guru or Linux Academy - 6-8 weeks",
    docker: "Complete Docker and containerization tutorial for DevOps skills - 2-3 weeks",
    kubernetes: "Learn Kubernetes orchestration for production deployments - 4-6 weeks",
    go: "Learn Go programming language for building scalable systems - 3-4 weeks",
    rust: "Master Rust for systems programming and performance - 6-8 weeks",
    graphql: "Build GraphQL APIs as an alternative to REST - 2-3 weeks",
    "c++": "Learn C++ for systems programming and game development - 8-12 weeks",
    microservices: "Study microservices architecture patterns and implementation - 4-5 weeks",
    ci: "Set up CI/CD pipelines with GitHub Actions or Jenkins - 2-3 weeks",
  };

  const recommendations: string[] = [];
  for (const skill of skills.slice(0, 3)) {
    for (const [key, value] of Object.entries(keywordMap)) {
      if (skill.toLowerCase().includes(key)) {
        recommendations.push(value);
        break;
      }
    }
    if (recommendations.length < skills.length) {
      recommendations.push(`Learn ${skill} - highly requested in job postings`);
    }
  }

  return recommendations.slice(0, 4);
}

/**
 * Check if LLM is available
 */
export function isLLMAvailable(): boolean {
  return getActiveLLMConfig() !== null;
}

/**
 * Get LLM status for debugging
 */
export function getLLMStatus(): string {
  const config = getActiveLLMConfig();
  if (!config) {
    return "❌ No LLM configured (Groq/Deepseek/OpenAI). Using fallback basic generation.";
  }
  return `✅ Using ${config.provider.toUpperCase()} (${config.model})`;
}
