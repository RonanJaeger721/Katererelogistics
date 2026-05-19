import { GoogleGenAI } from "@google/genai";

// Client-side helper to interact with our backend
export async function submitQuote(formData: any) {
  const response = await fetch('/api/quote', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit quote');
  }
  
  return await response.json();
}
