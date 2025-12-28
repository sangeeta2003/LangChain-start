import { config } from "dotenv";
config({ override: true });

import { PromptTemplate } from "@langchain/core/prompts";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { StringOutputParser } from "@langchain/core/output_parsers";

// Step 1: Setup the model
const model = new ChatGoogleGenerativeAI({
  model: "models/gemini-2.5-flash",
  temperature: 0.7,
  maxOutputTokens: 2048,
  apiKey: process.env.GOOGLE_API_KEY,
});

// Step 2: Create a prompt
const prompt = PromptTemplate.fromTemplate(
  "Explain the concept of {topic} to a beginner."
);

// Step 3: Setup output parser
const outputParser = new StringOutputParser();

// Step 4: Create the LCEL chain
const chain = prompt.pipe(model).pipe(outputParser);

// Step 5: Run the chain
async function main() {
  const rawRes = await chain.invoke({ topic: "quantum computing" });
  // Use outputParser.parse() to get the string content
  const parsedRes = outputParser.parse(rawRes);
  console.log("Gemini Response:\n", parsedRes);
}

main();
