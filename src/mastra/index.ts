import { Mastra } from "@mastra/core/mastra";
import { LibSQLStore } from "@mastra/libsql";
import { fileMemoryStorageAgent } from "./agents/file-memory-storage-agent";
import { localMemoryStorageAgent } from "./agents/local-memory-storage-agent";
import { mastraMemoryStorageAgent } from "./agents/mastra-memory-storage-agent";

export const mastra = new Mastra({
  agents: { localMemoryStorageAgent, fileMemoryStorageAgent, mastraMemoryStorageAgent },
  storage: new LibSQLStore({
    // stores observability, scores, ... into memory storage, if it needs to persist, change to file:../mastra.db
    url: ":memory:"
  }),
  telemetry: { enabled: false }
});
