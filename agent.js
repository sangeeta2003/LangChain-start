// import { config } from "dotenv";
// config({ override: true });

// import { PromptTemplate } from "@langchain/core/prompts";
// import { StringOutputParser } from "@langchain/core/output_parsers";
// import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
// import { initializeAgentExecutorWithOptions } from "langchain/agents";
// import { SerpAPI } from "@langchain/community/tools/serpapi";
// import { AgentExecutor, createOpenAIToolsAgent } from "langchain/agents";

// // Step 1: Setup the model
// const model = new ChatGoogleGenerativeAI({
//   model: "models/gemini-2.5-flash",
//   temperature: 0.7,
//   maxOutputTokens: 2048,
//   apiKey: process.env.GOOGLE_API_KEY,
// });

// const searchTool = new SerpAPI(process.env.SERPAPI_API_KEY,{
//     location: "India",
// })

// const agent = await initializeAgentExecutorWithOptions(
//     [searchTool],
//     model
// );

// const res = await agent.invoke({
//     input:"What is the latest news about ISRO ?",
// })

// console.log("Final output", res.ouput);



import { config } from "dotenv";
config({ override: true });

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SerpAPI } from "@langchain/community/tools/serpapi";
import { createReactAgent } from "@langchain/langgraph/prebuilt";

// 1️⃣ Setup Gemini model
const model = new ChatGoogleGenerativeAI({
  model: "models/gemini-2.5-flash",
  temperature: 0,
  apiKey: process.env.GOOGLE_API_KEY,
});

// 2️⃣ Correct SerpAPI tool initialization (positional arguments)
const tools = [
  new SerpAPI(process.env.SERPAPI_API_KEY, { gl: "in" }), // gl = India
];

// 3️⃣ Create Agent
const agent = createReactAgent({
  llm: model,
  tools,
});

// 4️⃣ Invoke Agent
async function run() {
  try {
    const result = await agent.invoke({
      messages: [
        { role: "user", content: "What is the latest news about ISRO?" },
      ],
    });

    console.log("\nFinal Output:\n");
    console.log(result.messages.at(-1).content);
  } catch (err) {
    console.error("Error running agent:", err.message);
  }
}

run();
