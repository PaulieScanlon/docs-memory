import { Memory } from "@mastra/memory";
import { Agent } from "@mastra/core/agent";
import { LibSQLStore } from "@mastra/libsql";
import { openai } from "@ai-sdk/openai";

export const fileMemoryStorageAgent = new Agent({
  name: "file-memory-storage-agent",
  instructions: "You are an agent with memory.",
  model: openai("gpt-4o"),
  memory: new Memory({
    options: {
      lastMessages: 20
    },
    storage: new LibSQLStore({
      url: "file:../file-memory-storage-agent.db"
    })
  })
});
