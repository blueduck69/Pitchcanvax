import { GoogleGenAI, Type } from "@google/genai";
import { Board, StartupTemplate, STARTUP_TEMPLATES } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface GeneratedBlock {
  title: string;
  content: string;
}

/**
 * Generates a startup board using AI (Gemini) or a fallback if it fails.
 */
export async function generateStartupBoard(templateId: string, idea: string): Promise<Board> {
  const template = STARTUP_TEMPLATES.find(t => t.id === templateId);
  if (!template) {
    throw new Error(`Template not found: ${templateId}`);
  }

  try {
    // If API key is missing, go straight to fallback
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is missing. Using fallback generation.");
      return generateFallbackBoard(template, idea);
    }

    const prompt = `
      You are a startup expert and venture capitalist. 
      Generate a structured startup board for the following idea: "${idea}".
      
      Template: ${template.name}
      Sections to generate:
      ${template.blocks.map(b => `- ${b.title}: ${b.description}`).join('\n')}
      
      Requirements:
      - Return a JSON object where keys are the section titles and values are the generated content.
      - Content should be concise, practical, and investor-ready.
      - Avoid long paragraphs; use bullet points or short, punchy sentences.
      - Focus on high-impact insights.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: template.blocks.reduce((acc: any, block) => {
            acc[block.title] = { type: Type.STRING };
            return acc;
          }, {} as any),
          required: template.blocks.map(b => b.title)
        }
      }
    });

    const generatedData = JSON.parse(response.text || '{}');
    
    return createBoardFromData(template, idea, generatedData);
  } catch (error) {
    console.error("AI Generation failed, using fallback:", error);
    return generateFallbackBoard(template, idea);
  }
}

/**
 * Creates a board object from generated or fallback data.
 */
function createBoardFromData(template: StartupTemplate, idea: string, data: Record<string, string>): Board {
  const boardId = crypto.randomUUID();
  const now = Date.now();

  return {
    id: boardId,
    title: `${template.name} - ${idea.substring(0, 20)}...`,
    templateType: template.id,
    startupIdea: idea,
    createdAt: now,
    updatedAt: now,
    nodes: template.blocks.map((block, i) => ({
      id: `node-${i}-${boardId}`,
      type: 'founderBlock',
      position: { x: block.defaultX, y: block.defaultY },
      data: {
        title: block.title,
        content: data[block.title] || `[No content generated for ${block.title}]`,
        description: block.description,
        color: block.color
      }
    })),
    edges: []
  };
}

/**
 * Generates a fallback board with placeholder content.
 */
function generateFallbackBoard(template: StartupTemplate, idea: string): Board {
  const fallbackData: Record<string, string> = {};
  
  template.blocks.forEach(block => {
    fallbackData[block.title] = `Strategic insights for ${block.title} based on your idea: "${idea.substring(0, 50)}...". [AI Generation Fallback Mode]`;
  });

  return createBoardFromData(template, idea, fallbackData);
}

/**
 * Creates a blank board based on a template.
 */
export function createBlankBoard(templateId: string): Board {
  const template = STARTUP_TEMPLATES.find(t => t.id === templateId);
  if (!template) {
    throw new Error(`Template not found: ${templateId}`);
  }

  const boardId = crypto.randomUUID();
  const now = Date.now();

  return {
    id: boardId,
    title: `New ${template.name}`,
    templateType: template.id,
    startupIdea: "Manual Creation",
    createdAt: now,
    updatedAt: now,
    nodes: template.blocks.map((block, i) => ({
      id: `node-${i}-${boardId}`,
      type: 'founderBlock',
      position: { x: block.defaultX, y: block.defaultY },
      data: {
        title: block.title,
        content: "",
        description: block.description,
        color: block.color
      }
    })),
    edges: []
  };
}
