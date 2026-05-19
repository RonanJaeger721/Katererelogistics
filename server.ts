import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Quote Submissions
  app.post('/api/quote', async (req, res) => {
    try {
      const quoteData = req.body;
      console.log('Received Quote Request:', quoteData);
      
      // Here we could use Gemini to generate a professional logistics summary or response
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a professional logistics coordinator for Katerere Logistics. 
        Analyze this transport quote request and provide a professional 2-sentence confirmation message 
        acknowledging the specific details (pickup/delivery/goods). 
        Request: ${JSON.stringify(quoteData)}`,
      });

      res.status(200).json({ 
        success: true, 
        message: 'Quote request received successfully!',
        aiResponse: response.text 
      });
    } catch (error) {
      console.error('Error handling quote:', error);
      res.status(500).json({ error: 'Failed to process quote request' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
