## Agent Memory in Mastra

---

### Introduction

Agents in Mastra can remember past conversations using memory with a storage provider like LibSQLStore.

There are 3 ways to configure LibSQLStore depending on your needs:

- Shared storage
- Dedicated file storage
- Dedicated in-memory storage

Let's break down when to use each 🧵

---

### Shared Storage

No storage defined? Agent uses Mastra-level storage. Simple setup, all agents share one database. Perfect for getting started.

```typescript filename="src/mastra/agents/mastra-memory-storage-agent.ts"
export const mastraMemoryStorageAgent = new Agent({
  name: "mastra-memory-storage-agent",
  instructions: "You are an agent with memory.",
  model: "openai/gpt-4o",
  memory: new Memory({
    // uses storage from Main mastra instance, e.g ` url: ":memory:"`
    options: {
      lastMessages: 20
    }
  })
});
```

[alt: TypeScript code showing an agent with memory configuration using shared Mastra-level storage, no storage property defined in Memory constructor]

---

### Dedicated File Storage

Agent gets its own persistent database file. Data survives restarts, completely isolated from other agents. Use when you need data separation or compliance.

```typescript filename="src/mastra/agents/file-memory-storage-agent.ts"
export const fileMemoryStorageAgent = new Agent({
  name: "file-memory-storage-agent",
  instructions: "You are an agent with memory.",
  model: "openai/gpt-4o",
  memory: new Memory({
    options: {
      lastMessages: 20
    },
    storage: new LibSQLStore({
      url: "file:../file-memory-storage-agent.db"
    })
  })
});
```

[alt: TypeScript code showing an agent with dedicated file-based storage using LibSQLStore with url pointing to file-memory-storage-agent.db]

---

### Dedicated In-Memory Storage

Agent gets its own ephemeral database. Fast, isolated, no disk I/O. Great for testing or handling sensitive data that shouldn't persist.

```typescript filename="src/mastra/agents/local-memory-storage-agent.ts"
export const localMemoryStorageAgent = new Agent({
  name: "local-memory-storage-agent",
  instructions: "You are an agent with memory.",
  model: "openai/gpt-4o",
  memory: new Memory({
    options: {
      lastMessages: 20
    },
    storage: new LibSQLStore({
      url: ":memory:"
    })
  })
});
```

[alt: TypeScript code showing an agent with dedicated in-memory storage using LibSQLStore with url set to :memory:]

---

### Summary

Choose your storage strategy:
• Shared: Simple, single database
• File: Persistent, isolated
• In-Memory: Fast, ephemeral

Mix and match based on each agent's needs. Postgres, Upstash, and Cloudflare D1 also supported.

Docs: https://mastra.ai/en/docs/memory/overview
