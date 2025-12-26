# Deobfuscation Status

This document maps obfuscated symbols to their likely responsibilities and the AST-sliced files produced by `decompose.js mass-extract`.
Paths in the table refer to the raw AST output under `modules/` before any bucket-based reorganization.

## Buckets (Proposed)

- `infra`: runtime/bootstrap helpers and module system prelude.
- `core`: entrypoint, init sequence, CLI argument parsing/dispatch.
- `app`: Ink/React UI components, styles, and UI notifications.
- `engine`: LLM loop, streaming, compaction, message normalization, API orchestration.
- `tools`: tool definitions, schemas, tool dispatch/execution wrappers.
- `exec`: shell execution, sandboxing, and process launching.
- `mcp`: MCP clients/servers and Chrome/MCP bridge.
- `ide`: IDE detection, status, and integration UX.
- `auth`: OAuth authentication flow, token management, and account roles.
- `telemetry`: tracing, metrics, and analytics hooks.
- `utils`: generic helpers or glue that do not fit the above.
- `prompts`: large instruction blocks and system prompt builders.
- `agents`: agent definitions (agentType, whenToUse, tools, system prompts) and agent management utilities.
- `plugins`: plugin system, marketplace, and configuration.
- `vendor`: third-party libraries, bundled runtimes, and data tables.

## Known Mappings

| Bucket      | Original Name | AST File                  | Purpose                                                              | Proposed Name              |
| :---------- | :------------ | :------------------------ | :------------------------------------------------------------------- | :------------------------- |
| `core`      | `ZV7`         | `modules/zzzzzz_entry.js` | Main CLI entry point. Handles fast-path arguments (`--version`).     | `cliEntryPoint`            |
| `core`      | `OF9`         | `modules/012259_OF9.js`   | Dispatcher invoked by `ZV7`. Initializes environment.                | `initAndDispatch`          |
| `core`      | `tK7`         | `modules/012252_tK7.js`   | Main initialization. Sets up signal handlers and client type.        | `mainInit`                 |
| `core`      | `QV7`         | `modules/012255_QV7.js`   | CLI command processing using `commander`. Defines flags and actions. | `runCommander`             |
| `engine`    | `kn2`         | `modules/009216_kn2.js`   | Core event queue for telemetry and logging.                          | `CoreEventQueue`           |
| `engine`    | `yY7`         | `modules/011519_yY7.js`   | Model constants and default agent system prompts.                    | `agentConstants`           |
| `engine`    | `sW9`         | `modules/011653_sW9.js`   | Evaluates hook conditions using an LLM.                              | `hookEvaluator`            |
| `engine`    | `AK9`         | `modules/011656_AK9.js`   | Uses a subagent to verify complex hook conditions/stop criteria.     | `agentHookEvaluator`       |
| `engine`    | `rV9`         | `modules/011996_rV9.js`   | Analyzes conversation for user frustration and PR requests.          | `sessionQualityClassifier` |
| `engine`    | `ew`          | `modules/008217_ew.js`    | Core async generator for LLM interactions and agentic loops.         | `agentQueryLoop`           |
| `engine`    | `zHA`         | `modules/011531_zHA.js`   | Async generator wrapper for streaming LLM responses.                 | `streamLLMResponse`        |
| `engine`    | `SW9`         | `modules/011533_SW9.js`   | Core API interaction logic, handling tool schemas and retries.       | `coreApiCall`              |
| `engine`    | `B4A`         | `modules/010235_B4A.js`   | Logic for subagent queries and task boundaries.                      | `subagentQuery`            |
| `engine`    | `X97`         | `modules/010526_X97.js`   | Normalizes attachments for the API (injects meta-instructions).      | `attachmentNormalizer`     |
| `engine`    | `GJ`          | `modules/010504_GJ.js`    | Normalizes and filters messages for API calls.                       | `messageNormalizer`        |
| `engine`    | `CT2`         | `modules/007894_CT2.js`   | Entry point for conversation compaction (auto-summarization).        | `compactConversation`      |
| `engine`    | `NJ1`         | `modules/007836_NJ1.js`   | Implementation of the compaction/summarization flow.                 | `executeCompaction`        |
| `engine`    | `oC`          | `modules/005215_oC.js`    | Creates the Anthropic API client with appropriate credentials.       | `createApiClient`          |
| `tools`     | `xq0`         | `modules/010313_xq0.js`   | Definition for the Web Search tool.                                  | `webSearchToolDef`         |
| `tools`     | `HX1`         | `modules/008136_HX1.js`   | Builds JSON schemas for tool usage.                                  | `toolSchemaBuilder`        |
| `tools`     | `ly2`         | `modules/008143_ly2.js`   | Post-processes tool use inputs.                                      | `toolInputTransformer`     |
| `tools`     | `_F0`         | `modules/008169_F0.js`    | Class managing tool execution state.                                 | `ToolExecutor`             |
| `tools`     | `CX1`         | `modules/008226_CX1.js`   | Dispatches tool use requests to handlers.                            | `toolDispatcher`           |
| `tools`     | `eg5`         | `modules/008227_eg5.js`   | Wraps tool execution with progress reporting.                        | `toolProgressWrapper`      |
| `tools`     | `Au5`         | `modules/008228_Au5.js`   | Final caller for tool implementations.                               | `toolCaller`               |
| `tools`     | `rH`          | `modules/010591_rH.js`    | Definition for the Bash tool.                                        | `bashToolDef`              |
| `tools`     | `$r`          | `modules/008009_$r.js`    | Definition for the Edit tool.                                        | `editToolDef`              |
| `tools`     | `Sm`          | `modules/006961_Sm.js`    | Definition for the Write tool.                                       | `writeToolDef`             |
| `tools`     | `aN`          | `modules/005337_aN.js`    | Definition for the Read tool.                                        | `readToolDef`              |
| `tools`     | `j3`          | `modules/003785_j3.js`    | Tool name constant for Edit.                                         | `editToolName`             |
| `tools`     | `FI`          | `modules/003875_FI.js`    | Tool name constant for Write.                                        | `writeToolName`            |
| `tools`     | `T3`          | `modules/003791_T3.js`    | Tool name constant for Read.                                         | `readToolName`             |
| `tools`     | `Mo`          | `modules/010286_ASA.js`   | Definition for the Task (subagent) tool.                             | `subagentToolDef`          |
| `tools`     | `MX`          | `modules/003937_P0A.js`   | Definition for the TodoWrite tool.                                   | `todoToolDef`              |
| `tools`     | `n3`          | `modules/003871_n3.js`    | Tool name constant for Task (subagent).                              | `subagentToolName`         |
| `tools`     | `O4`          | `modules/003631_O4.js`    | Tool name constant for Bash.                                         | `bashToolName`             |
| `tools`     | `qV`          | `modules/003870_qV.js`    | Tool name constant for Glob.                                         | `globToolName`             |
| `tools`     | `OX`          | `modules/003873_OX.js`    | Tool name constant for Grep.                                         | `grepToolName`             |
| `tools`     | `VI`          | `modules/003784_VI.js`    | Tool name constant for WebFetch.                                     | `webFetchToolName`         |
| `tools`     | `iM`          | `modules/003880_iM.js`    | Tool name constant for WebSearch.                                    | `webSearchToolName`        |
| `tools`     | `lM`          | `modules/003877_lM.js`    | Tool name constant for NotebookEdit.                                 | `notebookEditToolName`     |
| `tools`     | `PI`          | `modules/008575_PI.js`    | Tool name constant for AskUserQuestion.                              | `askToolName`              |
| `tools`     | `D11`         | `modules/003916_D11.js`   | Tool name constant for TodoWrite.                                    | `todoToolName`             |
| `exec`      | `ms`          | `modules/011673_ms.js`    | Implementation of lifecycle hooks (commands/prompts on events).      | `hookExecutor`             |
| `exec`      | `c97`         | `modules/010588_c97.js`   | Low-level bash execution logic.                                      | `bashExecutor`             |
| `exec`      | `dW1`         | `modules/009017_dW1.js`   | Prepares and launches shell processes.                               | `shellLauncher`            |
| `exec`      | `DI` / `_B`   | `modules/003813_DI.js`    | Object managing sandboxing policies and execution.                   | `SandboxManager`           |
| `mcp`       | `Pw0`         | `modules/009732_Pw0.js`   | Tool definitions for the browser-based MCP.                          | `browserMCPDefinitions`    |
| `mcp`       | `wV9`         | `modules/012319_wV9.js`   | MCP socket server / Chrome native host bridge.                       | `mcpSocketServer`          |
| `mcp`       | `HV9`         | `modules/012302_HV9.js`   | MCP CLI entry handler (`--mcp-cli`).                                 | `mcpCliMain`               |
| `ide`       | `SB4`         | `modules/001688_SB4.js`   | Detects the current IDE/terminal environment.                        | `detectIDE`                |
| `ide`       | `K99`         | `modules/010212_K99.js`   | IDE connection status notifications in the UI.                       | `ideStatusNotifications`   |
| `auth`      | `cY`          | `modules/001681_cY.js`    | OAuth configuration and API endpoints.                               | `oauthConfig`              |
| `auth`      | `kO1`         | `modules/002018_kO1.js`   | Generates the OAuth authorization URL.                               | `buildAuthUrl`             |
| `auth`      | `GIQ`         | `modules/002021_GIQ.js`   | Manages OAuth accounts and roles.                                    | `oauthAccountManager`      |
| `auth`      | `bO1`         | `modules/002020_bO1.js`   | Handles OAuth token exchange and refresh.                            | `oauthTokenHandler`        |
| `auth`      | `hO1`         | `modules/002027_hO1.js`   | Compares OAuth account information.                                  | `compareOauthAccount`      |
| `telemetry` | `DW7`         | `modules/011987_DW7.js`   | Initialization for telemetry and tracing.                            | `telemetrySetup`           |
| `telemetry` | `x9`          | `modules/000491_x9.js`    | Performance and tracing marker function.                             | `performanceMark`          |
| `telemetry` | `jYB`         | `modules/002956_jYB.js`   | Initializes OpenTelemetry and statsig event logging.                 | `initTelemetry`            |
| `prompts`   | `zb`          | `modules/011511_zb.js`    | Builds the base system prompt for CLI sessions.                      | `systemPromptBuilder`      |
| `prompts`   | `hq0`         | `modules/010367_hq0.js`   | MCP tool discovery prompt for MCPSearch usage.                       | `mcpSearchPrompt`          |
| `prompts`   | `jW9`         | `modules/011513_jW9.js`   | MCP CLI usage prompt for schema-first calls.                         | `mcpCliPrompt`             |
| `prompts`   | `AY2`         | `modules/006989_AY2.js`   | Agent tool usage prompt with examples.                               | `agentToolPrompt`          |
| `prompts`   | `GCB`         | `modules/003908_GCB.js`   | Todo list tool instructions and examples.                            | `todoToolPrompt`           |
| `prompts`   | `aY0`         | `modules/007055_aY0.js`   | Conversation summary prompt (analysis + structured summary).         | `summaryPrompt`            |
| `prompts`   | `_F0`         | `modules/008118_$F0.js`   | Skill tool usage prompt and available skills list.                   | `skillToolPrompt`          |
| `prompts`   | `hJ9`         | `modules/011179_hJ9.js`   | Agent-creator prompt for generating new agents.                      | `agentCreatorPrompt`       |
| `prompts`   | `jB7`         | `modules/010268_jB7.js`   | Git commit and PR creation instructions prompt.                      | `gitCommitAndPrPrompt`     |
| `prompts`   | `yb`          | `modules/010465_yb.js`    | Output style prompts (Explanatory, Learning).                        | `outputStylePrompts`       |
| `prompts`   | `g77`         | `modules/011047_g77.js`   | Security review agent system prompt.                                 | `securityReviewPrompt`     |
| `prompts`   | `G89`         | `modules/010552_G89.js`   | Bash output summarization system prompt.                             | `bashSummaryPrompt`        |
| `prompts`   | `MZ9`         | `modules/010969_MZ9.js`   | PR comments plugin system prompt.                                    | `prCommentsPrompt`         |
| `prompts`   | `O77`         | `modules/011007_lZ9.js`   | Session search assistant system prompt.                              | `sessionSearchPrompt`      |
| `prompts`   | `aL0`         | `modules/011015_aL0.js`   | Code review plugin system prompt.                                    | `codeReviewPrompt`         |
| `prompts`   | `kg5`         | `modules/008202_kg5.js`   | Prompt suggestion generator system prompts.                          | `suggestionPrompts`        |
| `prompts`   | `YzB`         | `modules/003783_YzB.js`   | Web content summarization system prompt.                             | `webSummaryPrompt`         |
| `prompts`   | `mn1`         | `modules/003887_mn1.js`   | Role identification strings ("You are Claude Code...").              | `roleIdentities`           |
| `agents`    | `j63`         | `modules/003906_in1.js`   | Built-in agent definition: Claude guide agent.                       | `claudeGuideAgent`         |
| `agents`    | `FF0`         | `modules/008087_FF0.js`   | Built-in agent definition: General-purpose agent.                    | `generalPurposeAgent`     |
| `agents`    | `Py2`         | `modules/008089_Py2.js`   | Built-in agent definition: Status line setup agent.                  | `statuslineSetupAgent`     |
| `agents`    | `Jg5`         | `modules/008091_PHA.js`   | Built-in agent definition: Explore agent.                            | `exploreAgent`             |
| `agents`    | `Xg5`         | `modules/008093_XX1.js`   | Built-in agent definition: Plan agent.                                | `planAgent`                 |
| `agents`    | `HW7`         | `modules/011986_HW7.js`   | Built-in agent definition: Magic Docs agent.                         | `magicDocsAgent`           |
| `agents`    | `EF9`         | `modules/012227_EF9.js`   | Agent warmup function for pre-initialization.                        | `agentWarmup`               |
| `agents`    | `_63`         | `modules/003905_63.js`   | Constants for claude-code-guide agent (docs URLs, agent type name).  | `claudeGuideAgentConstants` |
| `agents`    | `wq0`         | `modules/010254_wq0.js`   | Resolves agent type from Task tool parameters.                       | `resolveAgentType`         |
| `agents`    | `v99`         | `modules/010253_v99.js`   | React component for displaying active subagent progress.              | `SubagentProgressDisplay`  |
| `agents`    | `_99`         | `modules/010239_99.js`   | React component for individual subagent status line.                 | `SubagentStatusLine`        |
| `agents`    | `mJ9`         | `modules/011184_mJ9.js`   | Validates agent definitions (type, tools, system prompt).            | `validateAgent`             |
| `agents`    | `jJ9`         | `modules/011147_jJ9.js`   | Saves/updates agent definition to file.                              | `saveAgent`                 |
| `agents`    | `DO0`         | `modules/011146_DO0.js`   | Creates and persists new agent definition file.                       | `createAgentFile`           |
| `agents`    | `RJ9`         | `modules/011143_RJ9.js`   | Resolves display path for agent definition file.                      | `getAgentDisplayPath`     |
| `agents`    | `dH1`         | `modules/011142_dH1.js`   | Resolves file system path for agent definition.                      | `getAgentFilePath`          |
| `agents`    | `_J9`         | `modules/011144_J9.js`   | Gets display path or source label for agent.                          | `getAgentSourceLabel`       |
| `agents`    | `HO0`         | `modules/011141_HO0.js`   | Resolves file path for agent definition based on source.              | `resolveAgentFilePath`     |
| `agents`    | `_47`         | `modules/010754_47.js`   | Analyzes agent description token usage and generates warnings.       | `analyzeAgentTokenUsage`    |
| `app`       | `HX9`         | `modules/011232_HX9.js`   | React component: Main agents management dialog.                      | `AgentsDialog`              |
| `app`       | `WX9`         | `modules/011226_WX9.js`   | React component: Agent details view.                                  | `AgentDetailsView`          |
| `app`       | `XX9`         | `modules/011223_XX9.js`   | React component: Agent edit menu.                                    | `AgentEditMenu`             |
| `app`       | `GX9`         | `modules/011217_GX9.js`   | React component: Agent creation final step.                          | `AgentCreationFinalStep`   |
| `app`       | `QX9`         | `modules/011214_QX9.js`   | React component: Agent creation confirmation screen.                 | `AgentCreationConfirm`     |
| `app`       | `PJ9`         | `modules/011155_PJ9.js`   | React component: Agent list display with filtering.                  | `AgentList`                  |
| `app`       | `FH1`         | `modules/010760_FH1.js`   | React component: Agent management and settings panel.                | `AgentManagementPanel`     |
| `app`       | `N47`         | `modules/010719_N47.js`   | Formats context usage report including agent token breakdown.        | `formatContextUsageReport`  |
| `app`       | `$39`         | `modules/010708_$39.js`   | React component: Visual context usage display with agent breakdown.   | `ContextUsageVisualization` |
| `app`       | `eJ9`         | `modules/011211_eJ9.js`   | React component: Agent Creator color selection step.                 | `AgentCreatorColorStep`    |
| `app`       | `dJ9`         | `modules/011186_dJ9.js`   | React component: Agent Creator type identifier step.                  | `AgentCreatorTypeStep`     |
| `app`       | `gJ9`         | `modules/011180_gJ9.js`   | React component: Agent Creator generation prompt step.                | `AgentCreatorGenerateStep` |
| `prompts`   | `Gx5`         | `modules/007748_zH0.js`   | Session title and branch generator system prompt.                    | `titleGeneratorPrompt`     |
| `prompts`   | `Hx5`         | `modules/007756_Hx5.js`   | Message delta summarization system prompt.                           | `deltaSummaryPrompt`       |
| `prompts`   | `n69`         | `modules/010463_n69.js`   | Resolves the output style for the assistant.                         | `resolveOutputStyle`       |
| `prompts`   | `TW9`         | `modules/011514_TW9.js`   | Generates environment information for the system prompt.             | `getEnvInfo`               |
| `app`       | `mDA`         | `modules/010231_mDA.js`   | Main React/Ink App component for the interactive session.            | `MainApp`                  |
| `app`       | `o17`         | `modules/009583_o17.js`   | Main prompt input component (Vim mode, history, suggestions).        | `PromptInput`              |
| `app`       | `t47`         | `modules/010866_t47.js`   | Implementation of the `/install-github-app` command.                 | `installGithubAppCmd`      |
| `app`       | `M39`         | `modules/010723_M39.js`   | Implementation of the `/cost` command.                               | `costCommand`              |
| `app`       | `cJ9`         | `modules/011189_cJ9.js`   | React component for the Agent Creator system prompt step.            | `AgentCreatorPromptStep`   |
| `app`       | `x0`          | `modules/011616_x0.js`    | Ink-based Select/Combobox component for the CLI UI.                  | `SelectComponent`          |
| `app`       | `AeA`         | `modules/003228_AeA.js`   | User onboarding and features catalog ("Quick Wins").                 | `onboardingCatalog`        |
| `app`       | `YY2`         | `modules/007001_YY2.js`   | Logic for determining billing and usage warnings.                    | `usageWarningLogic`        |
| `app`       | `WX5`         | `modules/007004_WX5.js`   | Formats rate limit and overage error messages.                       | `usageErrorMessage`        |
| `app`       | `hY0`         | `modules/007007_hY0.js`   | Formats "using extra usage" notification messages.                   | `extraUsageMessage`        |
| `app`       | `VJB`         | `modules/003006_VJB.js`   | Large CSS-in-JS style definitions for the CLI UI.                    | `AppStyles`                |
| `utils`     | `f17`         | `modules/009543_f17.js`   | Analyzes git history to find frequently modified files via LLM.      | `gitHistoryAnalyzer`       |
| `core`      | `ZV7`         | `modules/zzzzzz_entry.js` | Main CLI entry point. Handles fast-path arguments (`--version`).     | `cliEntryPoint`            |
| `core`      | `OF9`         | `modules/012259_OF9.js`   | Dispatcher invoked by `ZV7`. Initializes environment.                | `initAndDispatch`          |
| `core`      | `tK7`         | `modules/012252_tK7.js`   | Main initialization. Sets up signal handlers and client type.        | `mainInit`                 |
| `core`      | `QV7`         | `modules/012255_QV7.js`   | CLI command processing using `commander`. Defines flags and actions. | `runCommander`             |
| `core`      | `lD`          | `modules/001686_lD.js`    | Resolves the path to the CLI configuration file.                     | `resolveConfigPath`        |
| `core`      | `b1`          | `modules/011733_b1.js`    | Reads and caches the CLI configuration.                              | `getConfig`                |
| `core`      | `d0`          | `modules/011729_d0.js`    | Updates the CLI configuration with locking.                          | `updateConfig`             |
| `core`      | `IDA`         | `modules/011709_IDA.js`   | Implementation of the global CLI auto-updater.                       | `autoUpdater`              |
| `vendor`    | `LYQ`         | `modules/001942_LYQ.js`   | Sentry Node.js SDK (minified) with worker script.                    | `sentryNodeSDK`            |
| `vendor`    | `Qr0`         | `modules/001139_Qr0.js`   | highlight.js SQF (Arma) language definition.                         | `hljsSQF`                  |
| `vendor`    | `yp0`         | `modules/000976_yp0.js`   | highlight.js 1C:Enterprise (variant) language definition.            | `hljs1CVariant`            |
| `vendor`    | `nn0`         | `modules/001082_nn0.js`   | highlight.js Wolfram/Mathematica language definition.                | `hljsWolfram`              |
| `vendor`    | `N72`         | `modules/006906_N72.js`   | Uint16Array data table (possibly for character encoding/mapping).    | `uint16DataTable`          |
| `vendor`    | `Qn0`         | `modules/001062_Qn0.js`   | highlight.js 1C:Enterprise language definition.                      | `hljs1C`                   |
| `vendor`    | `YMB`         | `modules/004151_YMB.js`   | Regular expression for Unicode combining characters.                 | `combiningCharsRegex`      |
| `vendor`    | `efQ`         | `modules/002386_efQ.js`   | WASM binary for llhttp parser (Base64 encoded).                      | `llhttpWasm`               |
| `vendor`    | `Ef1`         | `modules/002385_Ef1.js`   | WASM binary for llhttp parser (duplicate/variant).                   | `llhttpWasmVariant`        |
| `vendor`    | `Jn0`         | `modules/001064_Jn0.js`   | highlight.js JavaScript language definition.                         | `hljsJavascript`           |
| `vendor`    | `Ui0`         | `modules/001046_Ui0.js`   | highlight.js GML language definition.                                | `hljsGML`                  |
| `vendor`    | `NL`          | `modules/007687_NL.js`    | xmlbuilder library for XML generation.                               | `xmlbuilder`               |
| `vendor`    | `GC2`         | `modules/007377_GC2.js`   | protobufjs descriptor handling and conversion.                       | `protobufDescriptors`      |
| `vendor`    | `RdA`         | `modules/001830_RdA.js`   | Sentry Scope class for managing error context.                       | `sentryScope`              |
| `vendor`    | `v$2`         | `modules/007399_v$2.js`   | grpc-js HTTP/2 subchannel connector.                                 | `grpcHttp2Connector`       |
| `vendor`    | `LGQ`         | `modules/001911_LGQ.js`   | Sentry BrowserTracing plugin for web performance monitoring.         | `sentryBrowserTracing`     |
| `vendor`    | `NU`          | `modules/002164_NU.js`    | Smithy/AWS data validation and conversion utilities.                 | `smithyDataUtils`          |
| `vendor`    | `lNB`         | `modules/004096_lNB.js`   | AWS SDK middleware stack construction.                               | `awsMiddlewareStack`       |
| `vendor`    | `rD`          | `modules/002223_rD.js`    | AWS SDK retry strategy and token bucket implementation.              | `awsRetryStrategy`         |
| `vendor`    | `S91`         | `modules/005444_S91.js`   | Internal Zod-like schema validation checks.                          | `zodSchemaChecks`          |
| `vendor`    | `WSB`         | `modules/004244_WSB.js`   | google-auth-library GoogleAuth class.                                | `googleAuth`               |
| `vendor`    | `IDB`         | `modules/003448_IDB.js`   | sharp image processing library operations.                           | `sharpImageOps`            |
| `vendor`    | `lL1`         | `modules/001906_lL1.js`   | Sentry browser metrics and performance instrumentation.              | `sentryBrowserMetrics`     |
| `vendor`    | `hn1`         | `modules/003869_hn1.js`   | Stainless/Anthropic SDK streaming response helper.                   | `stainlessStreaming`       |
| `vendor`    | `OV`          | `modules/004800_OV.js`    | Microsoft MSAL Authority class for authentication.                   | `msalAuthority`            |

## Large Files (500+ lines)

| Bucket | AST File | Lines | Likely Source | Evidence |
| :----- | :------- | ----: | :------------ | :------- |
<!-- LARGE_FILES_START -->
| vendor | `modules/004152_JMB.js` | 13026 | tr46 IDNA mapping table | heuristic: unicode mapping table |
| vendor | `modules/003104_JIB.js` | 10471 | React DevTools backend | match: /react-devtools|__REACT_DEVTOOLS_APPEND_COMPONENT_STACK__|getInternalModuleRanges/i |
| vendor | `modules/001480_mAQ.js` | 8520 | mime-db data | match: source: "iana" + application/ |
| vendor | `modules/008531_qI1.js` | 7223 | parse5 HTML parser | match: /IN_TABLE_BODY_MODE|DATA_STATE|parse5|tokenizer/i |
| vendor | `modules/003002_IJB.js` | 5925 | React (production runtime) | match: /react\.dev\/errors|Minified React error/i |
| vendor | `modules/007279_vG1.js` | 5364 | OpenTelemetry protobuf | match: /opentelemetry|OTLP/i |
| vendor | `modules/002316_jSQ.js` | 4945 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/009277_Lo2.js` | 4724 | Lodash 4.17.x | match: /lodash|4\.17\.21|_\.template/ |
| vendor | `modules/003774_aEB.js` | 2447 | Zod validation | match: /Zod|invalid_type|too_small|too_big/ |
| vendor | `modules/008367_Vk2.js` | 2226 | tree-sitter WASM bindings | match: /_ts_tree_|_ts_parser_|tree-sitter/ |
| vendor | `modules/007658_VR2.js` | 2140 | HTML entities table | match: /HTML_ENTITIES|XML_ENTITIES/ |
| vendor | `modules/002367_LaA.js` | 1882 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/001956_LJQ.js` | 1699 | fetch/blob types | match: /\[object Blob\]|\bBlob\b|FormData/ |
| vendor | `modules/008526_KI1.js` | 1626 | HTML DOM implementation | match: /mozHTMLParser|HTMLElement|ownerDocument\.implementation|DOCUMENT_NODE|ELEMENT_NODE|documentElement/ |
| vendor | `modules/006924_xG2.js` | 1542 | parse5 HTML parser | match: /IN_TABLE_BODY_MODE|DATA_STATE|parse5|tokenizer/i |
| vendor | `modules/002200_CY.js` | 1505 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/006567_wG0.js` | 1478 | ASN.1/X509 (node-forge) | match: /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X.509|asn1/ |
| vendor | `modules/007376_sI0.js` | 1296 | protobuf descriptors | match: /descriptorpb|com\.google\.protobuf|DescriptorProtos|EDITION_2023/i |
| vendor | `modules/006564_U51.js` | 1253 | ASN.1/X509 (node-forge) | match: /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X.509|asn1/ |
| vendor | `modules/000843_uu0.js` | 1232 | RxJS | match: /\bObservable\b|\bSubject\b|\bSubscriber\b|rxjs/ |
| vendor | `modules/002248_fh.js` | 1229 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| app | `modules/app/003006_VJB.js` | 1218 | app module | path: modules/app |
| vendor | `modules/000975_Sp0.js` | 1148 | highlight.js languages | match: /highlight\.js|hljs|language:|aliases:/i |
| vendor | `modules/002197_YCQ.js` | 1125 | fast-xml-parser | match: /XMLBuilder|XMLParser|XMLValidator/ |
| core | `modules/core/012255_QV7.js` | 1096 | core module | path: modules/core |
| vendor | `modules/007412_Jw2.js` | 1068 | tslib helpers | match: /__esDecorate|__runInitializers|__extends|__awaiter|__generator/ |
| app | `modules/app/010231_mDA.js` | 1068 | app module | path: modules/app |
| vendor | `modules/006554_JPA.js` | 1049 | jsbn BigInteger | match: /BigInteger|jsbn/i |
| vendor | `modules/005466_b_A.js` | 1026 | Zod validation | match: /Zod|invalid_type|too_small|too_big/ |
| vendor | `modules/007657_sV0.js` | 979 | DOMException messages | match: /Hierarchy request error|Index size error|DOMString size error/i |
| vendor | `modules/004167_Tr1.js` | 930 | fetch/blob types | match: /\[object Blob\]|\bBlob\b|FormData/ |
| mcp | `modules/006799_W52.js` | 878 | JSON-RPC schema | match: /\bjsonrpc\b/i |
| vendor | `modules/011908_rK9.js` | 877 | Commander CLI | match: /CommanderError|Command passed to \.addCommand\(\)/ |
| vendor | `modules/006538_U7.js` | 870 | fetch/blob types | match: /\[object Blob\]|\bBlob\b|FormData/ |
| vendor | `modules/002655_qrQ.js` | 831 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/004192_mr1.js` | 828 | BigNumber.js | match: /BigNumber Error/ |
| vendor | `modules/004104_ZOB.js` | 826 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/000846_iu0.js` | 800 | archive (tar/zip) | match: /ustar|tarball|untar|tar|zip/i |
| vendor | `modules/008609_Xu2.js` | 799 | uri-js URL parser | match: /URI is not a|URI can not be parsed|HTTP URIs must have a host/i |
| vendor | `modules/006907_gPA.js` | 797 | parse5 HTML parser | match: /IN_TABLE_BODY_MODE|DATA_STATE|parse5|tokenizer/i |
| vendor | `modules/008508_oHA.js` | 789 | HTML DOM implementation | match: /mozHTMLParser|HTMLElement|ownerDocument\.implementation|DOCUMENT_NODE|ELEMENT_NODE|documentElement/ |
| vendor | `modules/001972_l5A.js` | 769 | lru-cache | match: /LRU_CACHE_UNBOUNDED|ttlAutopurge|AbortController is not defined/i |
| vendor | `modules/010572_oq0.js` | 750 | glob/minimatch | match: /minimatch|glob|brace expansion/i |
| vendor | `modules/006558_XPA.js` | 747 | ASN.1/X509 (node-forge) | match: /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X.509|asn1/ |
| app | `modules/009583_o17.js` | 733 | CLI input component | match: /stash-hint|thinking-toggled|external_editor_used/i |
| vendor | `modules/002189_Hj1.js` | 717 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/002639_PaQ.js` | 712 | RxJS | match: /\bObservable\b|\bSubject\b|\bSubscriber\b|rxjs/ |
| vendor | `modules/002391_KN.js` | 708 | undici fetch/dispatcher | match: /referrerPolicySet|badPortsSet|normalizedMethodRecordsBase|webidl/i |
| vendor | `modules/002397_HgQ.js` | 708 | fetch/blob types | match: /\[object Blob\]|\bBlob\b|FormData/ |
| vendor | `modules/002440_rwA.js` | 702 | undici fetch/dispatcher | match: /referrerPolicySet|badPortsSet|normalizedMethodRecordsBase|webidl/i |
| mcp | `modules/005880_qjA.js` | 696 | JSON-RPC schema | match: /\bjsonrpc\b/i |
| plugins | `modules/011284_PX9.js` | 680 | Plugin marketplace manager | match: marketplace + plugin |
| vendor | `modules/004158_Fr1.js` | 660 | whatwg-url parser | match: /percentDecodeString|utf8PercentEncodeString|isSpecialQueryPercentEncode|isPathPercentEncode/ |
| vendor | `modules/010687_W39.js` | 660 | ansi/terminal | match: /ansi|xterm|tty/i |
| vendor | `modules/008529_HI1.js` | 644 | HTML DOM implementation | match: /mozHTMLParser|HTMLElement|ownerDocument\.implementation|DOCUMENT_NODE|ELEMENT_NODE|documentElement/ |
| vendor | `modules/005887_P3.js` | 643 | AJV JSON schema | match: /ajv|KeywordCxt|coerceTypes|useDefaults|CodeGen:|ValueScope/ |
| vendor | `modules/005957_m8.js` | 643 | AJV JSON schema | match: /ajv|KeywordCxt|coerceTypes|useDefaults|CodeGen:|ValueScope/ |
| vendor | `modules/008068_Ux2.js` | 635 | yaml | match: /\byaml\b/i |
| vendor | `modules/002171_LU.js` | 615 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/008504_QI1.js` | 598 | CSS selector engine | match: /Invalid selector|Bad combinator|cssid|combinator/i |
| vendor | `modules/008539_wg2.js` | 597 | HTML tag list | match: /ARTICLE|BLOCKQUOTE|CANVAS|FIELDSET|FIGCAPTION/ |
| mcp | `modules/002849_k6B.js` | 569 | JSON-RPC schema | match: /\bjsonrpc\b/i |
| mcp | `modules/005841_nH.js` | 567 | JSON-RPC schema | match: /\bjsonrpc\b/i |
| vendor | `modules/002148_QN.js` | 565 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| vendor | `modules/001461_ZmA.js` | 547 | GrowthBook SDK | match: /GrowthBook|remoteEval|gbloaded/i |
| vendor | `modules/003096_xtA.js` | 545 | ws WebSocket | match: /WebSocket is not open|CONNECTING|CLOSING|binaryType/ |
| vendor | `modules/007373_iz2.js` | 543 | protobufjs parser | match: /proto3_optional|syntax=\"proto[23]\"|proto2|proto3/ |
| vendor | `modules/009948_z09.js` | 537 | date-fns formatters | match: ordinalNumber + formatting + standalone |
| vendor | `modules/005912_jnB.js` | 533 | AJV JSON schema | match: /ajv|KeywordCxt|coerceTypes|useDefaults|CodeGen:|ValueScope/ |
| vendor | `modules/005977_usB.js` | 533 | AJV JSON schema | match: /ajv|KeywordCxt|coerceTypes|useDefaults|CodeGen:|ValueScope/ |
| vendor | `modules/007342_tF2.js` | 531 | js-sdsl OrderedMap/OrderedSet | match: /OrderedMap|OrderedSet|Iterator access denied!/i |
| mcp | `modules/006783_IP.js` | 527 | MCP transport manager | match: /sse-ide|ws-ide|mcp__ide__executeCode/i |
| vendor | `modules/007411_iW0.js` | 523 | gRPC JS | match: /channelz\.proto|grpc\+proto|@grpc\/grpc-js/i |
| app | `modules/009065_Vl2.js` | 523 | Vim-style input handler | match: "INSERT" + "NORMAL" + startOfLogicalLine |
| vendor | `modules/003441_Vi1.js` | 520 | color-convert | match: ansi16 + ansi256 + rgb + hsl |
| vendor | `modules/007088_ISA.js` | 518 | Markdown parser | match: blockquote + heading + fences + list |
| vendor | `modules/007384_eo.js` | 512 | gRPC JS | match: /channelz\.proto|grpc\+proto|@grpc\/grpc-js/i |
| vendor | `modules/004101_LLB.js` | 506 | AWS SDK / Smithy | match: /defaultSigningName: "bedrock"|smithy|aws-sdk|amazonaws/i |
| app | `modules/010991_ubA.js` | 504 | Log list/search UI | match: showAllProjects + filteredLogs |
| vendor | `modules/005705_X41.js` | 503 | Zod validation | match: /Zod|invalid_type|too_small|too_big/ |
| plugins | `modules/011244_$X9.js` | 503 | Plugin marketplace manager | match: marketplace + plugin |
| vendor | `modules/006543_UP.js` | 502 | ASN.1/X509 (node-forge) | match: /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X.509|asn1/ |
| vendor | `modules/006559_XG0.js` | 501 | ASN.1/X509 (node-forge) | match: /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X.509|asn1/ |
<!-- LARGE_FILES_END -->

## Libraries

| Original Name | Purpose                                                |
| :------------ | :----------------------------------------------------- |
| `JA`          | React library (v19.2.0)                                |
| `PD1`         | Commander library                                      |
| `V1`          | Terminal color helper (likely `picocolors` or similar) |

## Utilities

| Original Name | Purpose                                                   |
| :------------ | :-------------------------------------------------------- |
| `x9`          | Internal tracing/telemetry logger                         |
| `LF9`         | CLI App Service configuration (seeded during main import) |
