# Claude Code Agent Architecture

This document describes the core agentic structure and task execution loop of Claude Code, as discovered through reverse engineering.

## 1. The Core Loop: `agentQueryLoop` (`ew`)

The primary entry point for agentic reasoning is the `agentQueryLoop`. This is an async generator that manages the recursive interaction between the model and the environment.

### Responsibilities:
- **Compaction**: Automatically triggers conversation summarization (`CT2`) when the context window reaches a threshold.
- **Streaming**: Orchestrates the streaming response from the Anthropic API (`zHA`).
- **Tool Handling**: Dispatches tool calls to the `ToolExecutor` and manages their results.
- **Fallback**: Implements model fallback logic (e.g., switching from Sonnet to Haiku) on specific error conditions.
- **Recursion**: Continues the loop as long as the model continues to emit `tool_use` blocks.

## 2. Specialized Agents (`subagentQuery`)

Claude Code uses a "manager-worker" pattern where the main loop can launch specialized subagents using the `Task` tool.

### Components:
- **`subagentToolDef` (`Mo`)**: The definition of the `Task` tool. It validates inputs (description, prompt, subagent type) and handles both synchronous and asynchronous agent launches.
- **`subagentQuery` (`B4A`)**: The internal implementation that runs a subagent with a restricted toolset or specialized system prompt.
- **Agent Types**:
    - `MCPSearch`: Specialized for searching and discovering tools via the Model Context Protocol.
    - `AgentCreator`: Used for generating and configuring new agent behaviors.
    - `GitCommit`: Specialized for analyzing changes and drafting commit messages/PRs.

## 3. Tool Ecosystem

Agents interact with the system through a set of mapped tools:

| Internal Name | User-Facing Tool  | Description                                                              |
| :------------ | :---------------- | :----------------------------------------------------------------------- |
| `n3`          | `Task`            | Launches a specialized subagent for a specific task.                     |
| `O4`          | `Bash`            | Executes shell commands in the local environment.                        |
| `qV`          | `Glob`            | Performs file search using glob patterns.                                |
| `OX`          | `Grep`            | Semantic search or exact text matching within files.                     |
| `T3`          | `Read`            | Reads the contents of files (handles text, images, PDFs, and Notebooks). |
| `j3`          | `Edit`            | Performs precise text replacements in files.                             |
| `FI`          | `Write`           | Creates new files or overwrites existing ones.                           |
| `VI`          | `WebFetch`        | Fetches content from URLs.                                               |
| `iM`          | `WebSearch`       | Performs web searches to gather external information.                    |
| `PI`          | `AskUserQuestion` | Pauses execution to request clarification from the user.                 |
| `D11`         | `TodoWrite`       | Manages the interactive session's task list.                             |

## 4. Context Management

### Compaction (`NJ1`)
When a conversation grows too large, the `executeCompaction` module is called. It:
1.  Asks Claude to summarize the key points and accomplishments of the session so far.
2.  Preserves critical state like pending steering attachments and file change summaries.
3.  Replaces the older message history with a single "Compacted Summary" message to save tokens.

### System Prompt Builder (`zb`)
The system prompt is dynamically constructed by `systemPromptBuilder`, which injects:
- **Environment Info**: OS version, working directory, and git status.
- **Tool Definitions**: JSON schemas generated for all active tools.
- **Output Style**: Tone and formatting constraints (e.g., "concise").
- **Task Management**: Instructions on how to use the `TodoWrite` tool for planning.

## 5. Lifecycle Hooks & Quality Control

Claude Code implements a hook system for running automated checks or prompts on certain events.

- **`hookExecutor` (`ms`)**: Manages the execution of lifecycle hooks.
- **`hookEvaluator` (`sW9`)**: Evaluates simple hook conditions using an LLM.
- **`agentHookEvaluator` (`AK9`)**: Uses a full subagent to verify complex conditions (e.g., stop criteria).
- **`sessionQualityClassifier` (`rV9`)**: Analyzes the conversation to detect user frustration or intent to create a PR.
