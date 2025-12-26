# Claude Code Architectural Patterns

This document analyzes Claude Code's architecture through the lens of established conversational agent patterns (as cataloged in `chatprinciples.md`).

## Summary: A Hybrid High-Context System

Claude Code is a sophisticated hybrid that prioritizes **Ambient Context** and **Multi-Agent Coordination** while maintaining a strict **Task Stack** for sub-processes. It avoids the rigidity of traditional State Machines in favor of autonomous **Quality Gates** (Hooks).

---

## 1. Primary Architecture: Ambient Context + Multi-Agent Swarm

Claude Code behaves most like a **Hybrid Intent-Router + Ambient Context (#7)** and **Multi-Agent Swarm (#6)**.

### Ambient Context (#5) Implementation
*   **Modules**: `systemPromptBuilder` (`zb`) and `envInfoProvider` (`TW9`).
*   **Behavior**: Every model query is "primed" with a massive amount of state: OS version, current directory, git status, and dynamically generated JSON schemas for every tool.
*   **Benefit**: Matches the "Agent remembers everything" behavior, allowing for high-context coding decisions without repetitive user input.

### Multi-Agent Swarm (#6) Implementation
*   **Modules**: `agentQueryLoop` (`ew`) as the manager, with specialized workers.
*   **Specialists**:
    *   `MCPSearch`: Discovery of external tools.
    *   `GitCommit`: Specialized diff analysis and PR generation.
    *   `AgentCreator`: Interactive configuration of new agent behaviors.
*   **Benefit**: Separation of concerns allows specialists to use optimized prompts and restricted toolsets for higher accuracy.

---

## 2. Task Execution: Task Stack Architecture (#3)

Sub-tasks in Claude Code are treated as managed processes, directly implementing the **Task Stack Architecture**.

*   **Implementation**: The `Task` tool (`subagentToolDef` / `Mo`) and the `subagentQuery` (`B4A`) module.
*   **Process Model**: subagents are treated like child processes. The main agent can launch a task, wait for completion (synchronous), or let it run in the background (asynchronous).
*   **Context Boundaries**: Each subagent has its own session boundary, preventing "context pollution" in the main conversation.

---

## 3. Intent & Quality: Autonomous Quality Gates

Claude Code implements a pattern focused on autonomous verification, which acts as a fluid alternative to rigid **State Machine (#1)** review phases.

### Session Quality Classifier (#2 Hybrid)
*   **Module**: `sessionQualityClassifier` (`rV9`).
*   **Behavior**: An observer agent that classifies the conversation for user frustration or specific high-level intents (e.g., wanting to submit a PR). This is a specialized form of **Intent-Router (#2)**.

### Lifecycle Hooks (New Pattern)
*   **Modules**: `hookExecutor` (`ms`), `hookEvaluator` (`sW9`), and `agentHookEvaluator` (`AK9`).
*   **Behavior**: Runs autonomous checks on events (e.g., after a tool use).
*   **Quality Control**: Uses sub-LLM calls to verify "stop conditions" or "plan completion," ensuring the agent doesn't stop prematurely or hallucinate progress.

---

## 4. Pattern Comparison Matrix

| Feature              | Claude Code           | Patterns in `chatprinciples.md` |
| :------------------- | :-------------------- | :------------------------------ |
| **Topic Switching**  | Fluid (Ambient)       | **Ambient Context (#5)**        |
| **Task Delegation**  | Manager-Worker        | **Multi-Agent Swarm (#6)**      |
| **Sub-processes**    | Push/Pop Stack        | **Task Stack (#3)**             |
| **Progress Checks**  | Autonomous Hooks      | *Advanced Hybrid / Custom*      |
| **Intent Detection** | Conversation Observer | **Intent-Router (#2)**          |

## 5. Conclusion: Why this Hybrid?

Claude Code is built for **complex, non-linear workflows**. Unlike a simple chatbot (Intent-Router) or a rigid workflow engine (State Machine), it uses **Ambient Context** to understand the user's local environment and **Autonomous Hooks** to maintain quality without sacrificing the fluid, human-like interaction of an LLM.

