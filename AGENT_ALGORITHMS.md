# Agent Query Loop Algorithms & Agent Tracking

This document describes the core algorithms used in `agentQueryLoop` (`ew`) and how workers/agents are tracked throughout the execution.

## Core Algorithms in `agentQueryLoop`

### 1. **Recursive Generator Pattern (Tail Recursion)**

The main loop uses **tail recursion** via an async generator:

```typescript
async function* agentQueryLoop({ messages, systemPrompt, ... }) {
    // 1. Setup query tracking (chainId, depth)
    // 2. Handle conversation compaction
    // 3. Stream LLM response
    // 4. Execute tools
    // 5. Process attachments/hooks
    // 6. RECURSIVELY CALL ITSELF with updated messages
    yield* agentQueryLoop({ messages: [...F, ...L, ...N], ... })
}
```

**Key Characteristics:**
- Each iteration processes one "turn" of the conversation
- Messages accumulate: `[...previousMessages, ...assistantMessages, ...toolResults]`
- Recursion continues until no tool_use blocks are found
- Each recursive call represents a deeper level of agent nesting

### 2. **Query Tracking Algorithm (Chain ID + Depth)**

Tracks nested agent calls using a **chain ID** and **depth counter**:

```typescript
let queryTracking = toolUseContext.queryTracking
    ? {
        chainId: toolUseContext.queryTracking.chainId,  // Same for entire chain
        depth: toolUseContext.queryTracking.depth + 1    // Increments per level
      }
    : {
        chainId: generateUniqueId(),  // New chain starts here
        depth: 0                      // Root level
      };
```

**Purpose:**
- **`chainId`**: Unique identifier for the entire query chain (shared across all nested calls)
- **`depth`**: Tracks how deeply nested we are (0 = root, 1 = first subagent, 2 = subagent of subagent, etc.)

**Usage:**
- Telemetry events include `queryChainId` and `queryDepth` for correlation
- Helps track performance and debugging across nested agent calls
- Used in compaction, error reporting, and analytics

### 3. **Streaming Tool Execution Algorithm**

Two execution modes:

#### Mode A: Streaming Tool Executor (`ToolExecutor` class)

```typescript
// When feature flag enabled
const executor = new ToolExecutor(tools, canUseTool, context);

// As assistant messages stream in, tools are added immediately
for await (let message of streamLLMResponse(...)) {
    if (message.type === "assistant") {
        const toolUses = message.content.filter(c => c.type === "tool_use");
        for (let toolUse of toolUses) {
            executor.addTool(toolUse, message);  // Queues for execution
        }
    }

    // Stream completed results as they finish
    for (let result of executor.getCompletedResults()) {
        yield result.message;
    }
}

// After streaming, get remaining results
for await (let result of executor.getRemainingResults()) {
    yield result.message;
}
```

**ToolExecutor State Machine:**
- `pending` → `executing` → `completed` → `yielded`
- Tools execute **concurrently** when `isConcurrencySafe: true`
- Results stream out as soon as they complete
- Progress messages interleaved with results

#### Mode B: Sequential Tool Execution (Fallback)

```typescript
// Traditional sequential execution
for await (let result of executeToolsSequentially(toolUses, ...)) {
    yield result.message;
}
```

### 4. **Model Fallback Algorithm**

Implements automatic model downgrade on errors:

```typescript
try {
    for await (let message of streamLLMResponse({ model: primaryModel, ... })) {
        yield message;
    }
} catch (error) {
    if (error instanceof ModelFallbackError && fallbackModel) {
        // Clear previous messages (tombstone them)
        for (let msg of previousMessages) {
            yield { type: "tombstone", message: msg };
        }

        // Retry with fallback model
        yield* streamLLMResponse({
            model: fallbackModel,  // e.g., Sonnet → Haiku
            ...
        });
    }
}
```

**Fallback Triggers:**
- Rate limiting errors
- Model unavailable errors
- Specific error types that indicate model issues

### 5. **Conversation Compaction Algorithm**

Automatic summarization when context grows too large:

```typescript
// Check if compaction needed
const compactionResult = await compactConversation(messages, context);

if (compactionResult) {
    // Replace old messages with:
    // 1. Boundary marker
    // 2. Summary messages (compressed history)
    // 3. Recent attachments
    // 4. Hook results
    // 5. Messages to keep (recent ones)

    const compactedMessages = [
        compactionResult.boundaryMarker,
        ...compactionResult.summaryMessages,
        ...compactionResult.attachments,
        ...compactionResult.hookResults,
        ...compactionResult.messagesToKeep
    ];

    // Continue with compacted messages
    yield* agentQueryLoop({ messages: compactedMessages, ... });
}
```

**Compaction Tracking:**
- `autoCompactTracking.turnCounter`: Counts turns after compaction
- `autoCompactTracking.turnId`: Unique ID for this compaction cycle
- Prevents infinite compaction loops

### 6. **Tool Result Accumulation**

Messages are accumulated in three arrays:

```typescript
let L = [];  // Assistant messages (from LLM)
let N = [];  // Tool result messages (user messages)
let F = [];  // Previous messages (from last iteration)

// After tool execution:
// - L contains all assistant responses
// - N contains all tool results
// - F contains previous conversation

// Next iteration receives: [...F, ...L, ...N]
```

## Agent/Worker Tracking

### 1. **Agent ID Generation**

Each agent instance gets a unique ID:

```typescript
// In subagentQuery (B4A):
const agentId = override?.agentId
    ? override.agentId           // Reuse if provided
    : generateAgentId();         // Generate new: "a" + 3-byte hex

// Format: "a" + 6 hex chars (e.g., "a3f2b1")
function generateAgentId() {
    return `a${randomBytes(3).toString("hex")}`;
}
```

**Agent ID Usage:**
- Transcript logging: `agent-{agentId}.jsonl`
- Telemetry correlation
- Sidechain transcript recording
- Progress tracking in UI

### 2. **Agent Definition Tracking**

Active agents are tracked in `toolUseContext.options.agentDefinitions`:

```typescript
{
    allAgents: AgentDefinition[],      // All available agents (built-in + custom)
    activeAgents: AgentDefinition[]   // Currently active (filtered by source priority)
}
```

**Agent Resolution Priority:**
1. `built-in` (lowest priority, can be overridden)
2. `userSettings` (~/.config/claude/agents/)
3. `projectSettings` (.claude/agents/)
4. `policySettings` (policy-managed)
5. `flagSettings` (feature flags)
6. `plugin` (highest priority)

**Active Agent Selection:**
- Filters `allAgents` by source priority
- Higher priority sources override lower ones
- Passed to LLM API in `options.agents` for tool selection

### 3. **Query Chain Tracking**

Tracks the entire call chain across nested agents:

```typescript
// Root query (depth 0)
queryTracking = { chainId: "abc123", depth: 0 }

// First subagent (depth 1)
queryTracking = { chainId: "abc123", depth: 1 }  // Same chainId!

// Subagent of subagent (depth 2)
queryTracking = { chainId: "abc123", depth: 2 }  // Still same chainId!
```

**Benefits:**
- All telemetry events share same `queryChainId`
- Can trace entire execution tree
- Depth helps identify nesting level
- Used for performance analysis and debugging

### 4. **Subagent Context Isolation**

Each subagent gets isolated context:

```typescript
// In subagentQuery (B4A):
const subagentContext = {
    ...parentContext,
    agentId: newAgentId,                    // New ID
    messages: [...forkMessages, ...prompt],  // Isolated message history
    readFileState: newReadFileState(),       // Fresh file cache
    abortController: newAbortController(),  // Independent cancellation
    queryTracking: {
        chainId: parentContext.queryTracking.chainId,  // Same chain
        depth: parentContext.queryTracking.depth + 1   // Increment depth
    }
};

// Recursively call agentQueryLoop with isolated context
for await (let message of agentQueryLoop({
    toolUseContext: subagentContext,
    ...
})) {
    yield message;
}
```

**Isolation Features:**
- **Separate `readFileState`**: File cache doesn't leak between agents
- **Separate `abortController`**: Can cancel subagent independently
- **Isolated messages**: Only sees fork context + its own conversation
- **Shared `chainId`**: Still part of same query chain for tracking

### 5. **Async Agent Tracking**

For background agents (`run_in_background: true`):

```typescript
// Launch async agent
const asyncAgent = {
    agentId: generateAgentId(),
    status: "async_launched",
    description: taskDescription,
    prompt: taskPrompt,
    isAsync: true
};

// Track in UI
yield {
    type: "progress",
    data: {
        isAsync: true,
        status: "async_launched",
        agentId: asyncAgent.agentId,
        ...
    }
};

// Agent runs independently, results tracked separately
```

**Async Agent Characteristics:**
- Gets own `AbortController` (independent cancellation)
- Doesn't share `setAppState` (isolated state updates)
- Progress tracked via separate telemetry
- Can outlive parent agent

### 6. **Tool Executor State Tracking**

The `ToolExecutor` class tracks tool execution state:

```typescript
class ToolExecutor {
    tools: Array<{
        id: string,                    // Tool use ID
        block: ToolUseBlock,           // Original tool_use block
        assistantMessage: Message,     // Message containing tool_use
        status: "pending" | "executing" | "completed" | "yielded",
        isConcurrencySafe: boolean,     // Can run in parallel
        pendingProgress: Message[],     // Progress messages
        results: Message[],             // Tool result messages
        contextModifiers: Function[],  // Context update functions
        promise: Promise<void>         // Execution promise
    }>;

    hasErrored: boolean;               // Any tool failed?
    progressAvailableResolve: Function; // Progress notification
}
```

**State Transitions:**
1. **`pending`**: Tool added but not started
2. **`executing`**: Tool execution in progress
3. **`completed`**: Tool finished, results ready
4. **`yielded`**: Results already streamed to user

**Concurrency:**
- Tools with `isConcurrencySafe: true` execute in parallel
- Others wait for previous tools to complete
- Results stream out as soon as available

## Summary

**Algorithms:**
1. **Tail Recursion**: Recursive generator pattern for conversation turns
2. **Query Tracking**: Chain ID + depth for nested agent correlation
3. **Streaming Execution**: Concurrent tool execution with result streaming
4. **Model Fallback**: Automatic downgrade on errors
5. **Compaction**: Automatic conversation summarization
6. **Message Accumulation**: Three-array pattern (previous, assistant, tool results)

**Agent Tracking:**
1. **Agent IDs**: Unique per agent instance (`a` + 6 hex chars)
2. **Agent Definitions**: Priority-based resolution (built-in → plugin)
3. **Query Chains**: Shared `chainId` + incrementing `depth`
4. **Context Isolation**: Separate state per subagent
5. **Async Tracking**: Independent background agent execution
6. **Tool State**: State machine for concurrent tool execution

The system maintains full traceability from root query through arbitrary nesting of subagents, while keeping each agent's context isolated for safety and correctness.

