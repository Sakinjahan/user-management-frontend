
import { GoogleGenAI, Type } from "@google/genai";
import { SubTask, Priority, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export class GeminiService {
  /**
   * Generates a list of smart subtasks for a given high-level task description.
   */
  static async generateSubtasks(taskTitle: string, taskDescription?: string): Promise<string[]> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Break down this task into exactly 4-6 actionable, concise sub-steps: 
          Task: ${taskTitle}
          Details: ${taskDescription || 'N/A'}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["steps"]
          }
        }
      });

      const data = JSON.parse(response.text);
      return data.steps || [];
    } catch (error) {
      console.error("AI Subtask Generation Error:", error);
      return [];
    }
  }

  /**
   * Automatically suggests priority and category based on task text.
   */
  static async analyzeTask(text: string): Promise<{ priority: Priority, category: Category }> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this task and categorize it. 
          Task: "${text}"
          Options for Category: WORK, PERSONAL, HEALTH, FINANCE, OTHER
          Options for Priority: LOW, MEDIUM, HIGH, URGENT`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              priority: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["priority", "category"]
          }
        }
      });

      const data = JSON.parse(response.text);
      return {
        priority: (data.priority as Priority) || Priority.MEDIUM,
        category: (data.category as Category) || Category.OTHER
      };
    } catch (error) {
      return { priority: Priority.MEDIUM, category: Category.OTHER };
    }
  }
}
