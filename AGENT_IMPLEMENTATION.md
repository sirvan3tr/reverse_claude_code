# Agent Implementation Methodology

This document provides a pseudocode representation of the **Manager-Worker / Task Stack** methodology used by Claude Code, as discovered during deobfuscation.

## Core Logic: The Recursive Agent Loop

The system uses a single unified execution engine (`agentQueryLoop`) that handles both high-level management and specialized sub-tasks.

```typescript
/**
 * METHODOLOGY: Manager-Worker Hybrid
 * 1. Priming: Build massive ambient context (OS, Git, Files).
 * 2. Execution: Run a recursive tool-use loop (agentQueryLoop).
 * 3. Delegation: Use the 'Task' tool to push a new agent onto the Stack.
 * 4. Verification: Run autonomous Hooks to check quality/completion.
 */

// 1. DEFINE A SPECIALIZED WORKER (The "Worker")
const GitCommitAgent = {
  type: "GitCommit",
  systemPrompt: "You are an expert at analyzing diffs and writing PRs...",
  allowedTools: ["read_file", "bash", "grep"], // Restricted toolset
  model: "claude-3-5-sonnet"
};

// 2. THE CORE EXECUTION ENGINE (The "Manager")
async function* agentQueryLoop(userInput, context) {
  // Prime with Ambient Context (OS, Git Status, Project Map)
  let messages = [
    { role: "system", content: systemPromptBuilder(context) },
    { role: "user", content: userInput }
  ];

  while (true) {
    // Call LLM with current tools
    const response = await callAnthropicApi(messages, activeTools);

    // Process Tool Use (e.g., "Task" tool to spawn GitCommitAgent)
    if (response.hasToolUse("Task")) {
      const result = await subagentQuery(GitCommitAgent, response.taskPrompt);
      messages.push({ role: "tool_result", content: result });
      continue;
    }

    // RUN QUALITY GATES (Autonomous Hooks)
    const stopCheck = await runHook("verify_stop_condition", messages);
    if (stopCheck.ok) break;

    messages.push(response.message);
  }
}

// 3. TASK DELEGATION (The "Stack")
async function subagentQuery(agentDefinition, specificTask) {
  // Create a clean boundary/session for the subagent
  const subSession = createSubSession(agentDefinition);

  // Recursively run the loop for the worker
  return await agentQueryLoop(specificTask, subSession);
}
```

---

## Key Principles of this Methodology

1.  **Isolation**: Subagents (`GitCommit`, `MCPSearch`) run in their own "container" with restricted tools to prevent them from getting distracted or causing unintended side effects.
2.  **Recursive Reasoning**: The `agentQueryLoop` is the same engine for both the manager and the workers. Only the **Context** and the **Allowed Tools** change between levels.
3.  **No Rigid States**: Instead of a traditional "If State A then State B" state machine, it uses **Autonomous Hooks** (Stop Conditions) to decide if a task is actually finished.
4.  **Ambient Priming**: Every agent starts with a "God's eye view" of the user's terminal environment (OS version, git status, file map), eliminating the need for exploratory "Where am I?" queries.
5.  **Context Compaction**: When the conversation becomes too long, the `executeCompaction` module is triggered to summarize the history and preserve critical state, preventing token overflow.

