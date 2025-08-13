import { NextRequest, NextResponse } from 'next/server';
import ollama from 'ollama';
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  const { message } = await req.json();

  try {
    // 1. Read the markdown files to create a knowledge base
    const readmePath = path.join(process.cwd(), 'src', 'data', 'README.md');
    const imagePath = path.join(process.cwd(), 'src', 'data', 'IMAGE.md');
    const marketingPath = path.join(process.cwd(), 'src', 'data', 'marketing.md');

    const readmeContent = fs.readFileSync(readmePath, 'utf-8');
    const imageContent = fs.readFileSync(imagePath, 'utf-8');
    const marketingContent = fs.readFileSync(marketingPath, 'utf-8');

    const knowledgeBase = `
      ${readmeContent}
      ${imageContent}
      ${marketingContent}
    `;

    // 2. Create a prompt for the LLM
    const prompt = `You are an expert AI assistant for a website that lists awesome AI tools.
      Your knowledge base is provided below.
      Answer the user's question based on the information in the knowledge base.
      If the information is not in the knowledge base, say that you don't know.

      Knowledge Base:
      ---
      ${knowledgeBase}
      ---

      User's question: "${message}"
    `;

    // 3. Interact with the Ollama model
    // Make sure you have a model running with Ollama.
    // You can run a model with: `ollama run llama2`
    const response = await ollama.chat({
      model: 'llama2', // Change this to the model you are running
      messages: [{ role: 'user', content: prompt }],
    });

    // 4. Return the response from the model
    return NextResponse.json({ response: response.message.content });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ response: 'Sorry, something went wrong.' }, { status: 500 });
  }
}
