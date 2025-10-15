import { Memory } from "@mastra/memory";
import { Agent } from "@mastra/core/agent";
import { LibSQLStore } from "@mastra/libsql";
import { openai } from "@ai-sdk/openai";

export const mastraMemoryStorageAgent = new Agent({
  name: "mastra-memory-storage-agent",
  instructions: "You are an agent with memory.",
  model: openai("gpt-4o"),
  memory: new Memory({
    // uses storage from Main mastra instance, e.g ` url: ":memory:"`
    options: {
      lastMessages: 20
    }
  })
});
