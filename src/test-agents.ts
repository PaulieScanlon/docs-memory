import "dotenv/config";

import { mastra } from "./mastra";

const fmsAgent = mastra.getAgent("fileMemoryStorageAgent");

// Agent with file memory storage (url: "file:../file-agent-memory.db")
const fms1 = await fmsAgent.generate("Remember my favorite color is blue.", {
  memory: {
    thread: "user-123",
    resource: "test-123"
  }
});
console.log("fms1: ", fms1.text);
const fms2 = await fmsAgent.generate("What's my favorite color?", {
  memory: {
    thread: "user-123",
    resource: "test-123"
  }
});
console.log("fms2: ", fms2.text);

const lmsAgent = mastra.getAgent("localMemoryStorageAgent");

// Agent with local memory storage ( url: ":memory:")
const lms1 = await lmsAgent.generate("Remember my favorite color is pink.", {
  memory: {
    thread: "user-123",
    resource: "test-123"
  }
});
console.log("lms1: ", lms1.text);
const lms2 = await lmsAgent.generate("What's my favorite color?", {
  memory: {
    thread: "user-123",
    resource: "test-123"
  }
});
console.log("lms2: ", lms2.text);

const mmsAgent = mastra.getAgent("mastraMemoryStorageAgent");

// Agent with mastra memory storage ( url: ":memory:")
const mms1 = await mmsAgent.generate("Remember my favorite color is yellow.", {
  memory: {
    thread: "user-123",
    resource: "test-123"
  }
});
console.log("mms1: ", mms1.text);
const mms2 = await mmsAgent.generate("What's my favorite color?", {
  memory: {
    thread: "user-123",
    resource: "test-123"
  }
});
console.log("mms2: ", mms2.text);
