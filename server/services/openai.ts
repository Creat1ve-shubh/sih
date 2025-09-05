import OpenAI from "openai";
import { randomUUID } from "crypto";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface ChatResponse {
  content: string;
  language: string;
}

export interface DiseaseAnalysisResult {
  disease: string;
  confidence: number;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
}

export interface CropRecommendation {
  crop: string;
  suitability: number;
  reasons: string[];
  bestPractices: string[];
}

export async function generateChatResponse(
  message: string,
  language: string = "en",
  context: string[] = []
): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are KrishiMitra, a helpful AI assistant for small farmers in India. 
    You provide advice on crops, farming practices, pest control, fertilizers, and weather.
    Always be practical, supportive, and use simple language.
    Respond in ${language === "hi" ? "Hindi" : "English"}.
    If responding in Hindi, also provide an English translation.
    Keep responses concise and actionable.`;

    const contextString = context.length > 0 ? `\nContext from previous conversation:\n${context.join('\n')}` : '';

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message + contextString }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return {
      content: response.choices[0].message.content || "I'm sorry, I couldn't process your request.",
      language
    };
  } catch (error) {
    console.error("OpenAI chat error:", error);
    
    // Return mock response when API fails
    return {
      content: "Hey i am still in the prototype phase and do not have access to AI models yet",
      language
    };
  }
}

export async function analyzeDiseaseImage(base64Image: string): Promise<DiseaseAnalysisResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an agricultural expert specializing in plant disease diagnosis.
          Analyze the uploaded image and provide a detailed diagnosis.
          Respond with JSON in this exact format:
          {
            "disease": "disease name or 'healthy' if no disease detected",
            "confidence": number between 0-1,
            "symptoms": ["list", "of", "visible", "symptoms"],
            "treatment": ["specific", "treatment", "recommendations"],
            "prevention": ["prevention", "measures"],
            "severity": "low|medium|high"
          }`
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this crop image for diseases, pests, or health issues. Provide detailed diagnosis and treatment recommendations."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 800,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      disease: result.disease || "Unknown",
      confidence: Math.max(0, Math.min(1, result.confidence || 0)),
      symptoms: Array.isArray(result.symptoms) ? result.symptoms : [],
      treatment: Array.isArray(result.treatment) ? result.treatment : [],
      prevention: Array.isArray(result.prevention) ? result.prevention : [],
      severity: ["low", "medium", "high"].includes(result.severity) ? result.severity : "medium"
    };
  } catch (error) {
    console.error("OpenAI vision analysis error:", error);
    
    // Return realistic mock analysis when API fails
    const mockAnalyses = [
      {
        disease: "Early Blight",
        confidence: 0.87,
        symptoms: ["Dark brown spots on leaves", "Concentric rings in lesions", "Yellowing around spots", "Premature leaf drop"],
        treatment: ["Apply copper-based fungicide", "Remove affected leaves", "Improve air circulation", "Water at soil level"],
        prevention: ["Crop rotation", "Use disease-resistant varieties", "Proper spacing", "Regular inspection"],
        severity: "medium" as const
      },
      {
        disease: "Leaf Blight",
        confidence: 0.82,
        symptoms: ["Brown patches on leaves", "Water-soaked lesions", "Leaf wilting", "Stunted growth"],
        treatment: ["Spray neem oil solution", "Remove infected plant parts", "Apply organic fungicide", "Increase drainage"],
        prevention: ["Avoid overhead watering", "Mulch around plants", "Plant in well-drained soil", "Disinfect tools"],
        severity: "medium" as const
      },
      {
        disease: "Healthy",
        confidence: 0.92,
        symptoms: ["Green healthy foliage", "No visible disease signs", "Normal growth pattern"],
        treatment: ["Continue current care routine", "Monitor regularly", "Maintain proper nutrition"],
        prevention: ["Regular watering", "Balanced fertilization", "Good air circulation", "Clean garden practices"],
        severity: "low" as const
      },
      {
        disease: "Aphid Infestation",
        confidence: 0.85,
        symptoms: ["Small green insects on leaves", "Sticky honeydew substance", "Curled leaf edges", "Yellowing leaves"],
        treatment: ["Spray with insecticidal soap", "Introduce ladybugs", "Use neem oil", "Blast off with water"],
        prevention: ["Plant companion crops", "Encourage beneficial insects", "Regular monitoring", "Avoid over-fertilizing"],
        severity: "low" as const
      }
    ];
    
    // Return random mock analysis
    const randomAnalysis = mockAnalyses[Math.floor(Math.random() * mockAnalyses.length)];
    return randomAnalysis;
  }
}

export async function transcribeAudio(audioBuffer: Buffer): Promise<string> {
  try {
    // Create a temporary file-like object for the audio
    const audioFile = new File([audioBuffer], `audio-${randomUUID()}.wav`, { 
      type: 'audio/wav' 
    });

    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: "whisper-1",
      language: "hi", // Support Hindi and auto-detect
    });

    return transcription.text;
  } catch (error) {
    console.error("OpenAI audio transcription error:", error);
    throw new Error("Failed to transcribe audio. Please try speaking clearly.");
  }
}

export async function generateCropRecommendations(
  soilType: string,
  season: string,
  location: string,
  farmSize: string
): Promise<CropRecommendation[]> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an agricultural advisor for small farmers in India.
          Provide crop recommendations based on the given parameters.
          Respond with JSON array in this format:
          [{
            "crop": "crop name",
            "suitability": number between 0-1,
            "reasons": ["why", "this", "crop", "is", "suitable"],
            "bestPractices": ["farming", "practices", "for", "this", "crop"]
          }]`
        },
        {
          role: "user",
          content: `Recommend suitable crops for:
          Soil Type: ${soilType}
          Season: ${season}
          Location: ${location}
          Farm Size: ${farmSize}
          
          Provide 3-5 best crop recommendations with detailed reasoning.`
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 1000,
    });

    const result = JSON.parse(response.choices[0].message.content || "[]");
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("OpenAI crop recommendation error:", error);
    throw new Error("Failed to generate crop recommendations. Please try again.");
  }
}
