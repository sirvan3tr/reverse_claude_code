async function QV7() {
    x9("run_function_start");
    let A = new PD1;
    x9("run_commander_initialized"), A.hook("preAction", async () => {
        x9("preAction_start");
        let J = uV9();
        if (J instanceof Promise) await J;
        x9("preAction_after_init"), YdB(), iK7(), x9("preAction_after_migrations"), FM2(), x9("preAction_after_remote_settings")
    }), A.name("claude").description("Claude Code - starts an interactive session by default, use -p/--print for non-interactive output").argument("[prompt]", "Your prompt", String).helpOption("-h, --help", "Display help for command").option("-d, --debug [filter]", 'Enable debug mode with optional category filtering (e.g., "api,hooks" or "!statsig,!file")', (J) => {
        return !0
    }).addOption(new eK("-d2e, --debug-to-stderr", "Enable debug mode (to stderr)").argParser(Boolean).hideHelp()).option("--verbose", "Override verbose mode setting from config", () => !0).option("-p, --print", "Print response and exit (useful for pipes). Note: The workspace trust dialog is skipped when Claude is run with the -p mode. Only use this flag in directories you trust.", () => !0).addOption(new eK("--output-format <format>", 'Output format (only works with --print): "text" (default), "json" (single result), or "stream-json" (realtime streaming)').choices(["text", "json", "stream-json"])).addOption(new eK("--json-schema <schema>", 'JSON Schema for structured output validation. Example: {"type":"object","properties":{"name":{"type":"string"}},"required":["name"]}').argParser(String)).option("--include-partial-messages", "Include partial message chunks as they arrive (only works with --print and --output-format=stream-json)", () => !0).addOption(new eK("--input-format <format>", 'Input format (only works with --print): "text" (default), or "stream-json" (realtime streaming input)').choices(["text", "stream-json"])).option("--mcp-debug", "[DEPRECATED. Use --debug instead] Enable MCP debug mode (shows MCP server errors)", () => !0).option("--dangerously-skip-permissions", "Bypass all permission checks. Recommended only for sandboxes with no internet access.", () => !0).option("--allow-dangerously-skip-permissions", "Enable bypassing all permission checks as an option, without it being enabled by default. Recommended only for sandboxes with no internet access.", () => !0).addOption(new eK("--max-thinking-tokens <tokens>", "Maximum number of thinking tokens.  (only works with --print)").argParser(Number).hideHelp()).addOption(new eK("--max-turns <turns>", "Maximum number of agentic turns in non-interactive mode. This will early exit the conversation after the specified number of turns. (only works with --print)").argParser(Number).hideHelp()).addOption(new eK("--max-budget-usd <amount>", "Maximum dollar amount to spend on API calls (only works with --print)").argParser((J) => {
        let X = Number(J);
        if (isNaN(X) || X <= 0) throw Error("--max-budget-usd must be a positive number greater than 0");
        return X
    })).option("--replay-user-messages", "Re-emit user messages from stdin back on stdout for acknowledgment (only works with --input-format=stream-json and --output-format=stream-json)", () => !0).addOption(new eK("--enable-auth-status", "Enable auth status messages in SDK mode").default(!1).hideHelp()).option("--allowedTools, --allowed-tools <tools...>", 'Comma or space-separated list of tool names to allow (e.g. "Bash(git:*) Edit")').option("--tools <tools...>", 'Specify the list of available tools from the built-in set. Use "" to disable all tools, "default" to use all tools, or specify tool names (e.g. "Bash,Edit,Read"). Only works with --print mode.').option("--disallowedTools, --disallowed-tools <tools...>", 'Comma or space-separated list of tool names to deny (e.g. "Bash(git:*) Edit")').option("--mcp-config <configs...>", "Load MCP servers from JSON files or strings (space-separated)").addOption(new eK("--permission-prompt-tool <tool>", "MCP tool to use for permission prompts (only works with --print)").argParser(String).hideHelp()).addOption(new eK("--system-prompt <prompt>", "System prompt to use for the session").argParser(String)).addOption(new eK("--system-prompt-file <file>", "Read system prompt from a file").argParser(String).hideHelp()).addOption(new eK("--append-system-prompt <prompt>", "Append a system prompt to the default system prompt").argParser(String)).addOption(new eK("--append-system-prompt-file <file>", "Read system prompt from a file and append to the default system prompt").argParser(String).hideHelp()).addOption(new eK("--permission-mode <mode>", "Permission mode to use for the session").argParser(String).choices(CT)).option("-c, --continue", "Continue the most recent conversation", () => !0).option("-r, --resume [value]", "Resume a conversation by session ID, or open interactive picker with optional search term", (J) => J || !0).option("--fork-session", "When resuming, create a new session ID instead of reusing the original (use with --resume or --continue)", () => !0).option("--no-session-persistence", "Disable session persistence - sessions will not be saved to disk and cannot be resumed (only works with --print)").addOption(new eK("--resume-session-at <message id>", "When resuming, only messages up to and including the assistant message with <message.id> (use with --resume in print mode)").argParser(String).hideHelp()).addOption(new eK("--rewind-files <user-message-id>", "Restore files to state at the specified user message and exit (requires --resume)").hideHelp()).option("--model <model>", "Model for the current session. Provide an alias for the latest model (e.g. 'sonnet' or 'opus') or a model's full name (e.g. 'claude-sonnet-4-5-20250929').").option("--agent <agent>", "Agent for the current session. Overrides the 'agent' setting.").option("--betas <betas...>", "Beta headers to include in API requests (API key users only)").option("--fallback-model <model>", "Enable automatic fallback to specified model when default model is overloaded (only works with --print)").option("--settings <file-or-json>", "Path to a settings JSON file or a JSON string to load additional settings from").option("--add-dir <directories...>", "Additional directories to allow tool access to").option("--ide", "Automatically connect to IDE on startup if exactly one valid IDE is available", () => !0).option("--strict-mcp-config", "Only use MCP servers from --mcp-config, ignoring all other MCP configurations", () => !0).option("--session-id <uuid>", "Use a specific session ID for the conversation (must be a valid UUID)").option("--agents <json>", `JSON object defining custom agents (e.g. '{"reviewer": {"description": "Reviews code", "prompt": "You are a code reviewer"}}')`).option("--setting-sources <sources>", "Comma-separated list of setting sources to load (user, project, local).").option("--plugin-dir <paths...>", "Load plugins from directories for this session only (repeatable)").option("--disable-slash-commands", "Disable all slash commands", () => !0).option("--chrome", "Enable Claude in Chrome integration").option("--no-chrome", "Disable Claude in Chrome integration").action(async (J, X) => {
        if (x9("action_handler_start"), J === "code") n("tengu_code_prompt_ignored", {}), console.warn(V1.yellow("Tip: You can launch Claude Code with just `claude`")), J = void 0;
        if (J && typeof J === "string" && !/\s/.test(J) && J.length > 0) n("tengu_single_word_prompt", {
            length: J.length
        });
        let {
            debug: I = !1,
            debugToStderr: W = !1,
            dangerouslySkipPermissions: K,
            allowDangerouslySkipPermissions: V = !1,
            tools: H = [],
            allowedTools: D = [],
            disallowedTools: F = [],
            mcpConfig: E = [],
            permissionMode: z,
            addDir: $ = [],
            fallbackModel: L,
            betas: N = [],
            ide: M = !1,
            sessionId: R,
            includePartialMessages: j,
            pluginDir: P = []
        } = X, b = X.agents, S = X.agent;
        if (P.length > 0) eT0(P), Ho();
        i52();
        let {
            outputFormat: u,
            inputFormat: g
        } = X, s = X.verbose ?? b1().verbose, c = X.print, v = X.disableSlashCommands || !1, d = void 0, e = typeof d === "string" ? d : void 0, QA = d !== void 0, TA = X, wA = void 0, zA = void 0, SA = X.sdkUrl ?? void 0;
        if (SA) {
            if (!g) g = "stream-json";
            if (!u) u = "stream-json";
            if (X.verbose === void 0) s = !0;
            if (!X.print) c = !0
        }
        let _A = X.teleport ?? null,
            YA = X.remote ?? null;
        if (R) {
            if ((X.continue || X.resume) && !X.forkSession) process.stderr.write(V1.red(`Error: --session-id can only be used with --continue or --resume if --fork-session is also specified.
`)), process.exit(1);
            let U0 = J$(R);
            if (!U0) process.stderr.write(V1.red(`Error: Invalid session ID. Must be a valid UUID.
`)), process.exit(1);
            if (J12(U0)) process.stderr.write(V1.red(`Error: Session ID ${U0} is already in use.
`)), process.exit(1)
        }
        let RA = q9();
        if (L && X.model && L === X.model) process.stderr.write(V1.red(`Error: Fallback model cannot be the same as the main model. Please specify a different model for --fallback-model.
`)), process.exit(1);
        let EA = X.systemPrompt;
        if (X.systemPromptFile) {
            if (X.systemPrompt) process.stderr.write(V1.red(`Error: Cannot use both --system-prompt and --system-prompt-file. Please use only one.
`)), process.exit(1);
            try {
                let U0 = PR0(X.systemPromptFile);
                if (!AF1(U0)) process.stderr.write(V1.red(`Error: System prompt file not found: ${U0}
`)), process.exit(1);
                EA = UF9(U0, "utf8")
            } catch (U0) {
                process.stderr.write(V1.red(`Error reading system prompt file: ${U0 instanceof Error?U0.message:String(U0)}
`)), process.exit(1)
            }
        }
        let xA = X.appendSystemPrompt;
        if (X.appendSystemPromptFile) {
            if (X.appendSystemPrompt) process.stderr.write(V1.red(`Error: Cannot use both --append-system-prompt and --append-system-prompt-file. Please use only one.
`)), process.exit(1);
            try {
                let U0 = PR0(X.appendSystemPromptFile);
                if (!AF1(U0)) process.stderr.write(V1.red(`Error: Append system prompt file not found: ${U0}
`)), process.exit(1);
                xA = UF9(U0, "utf8")
            } catch (U0) {
                process.stderr.write(V1.red(`Error reading append system prompt file: ${U0 instanceof Error?U0.message:String(U0)}
`)), process.exit(1)
            }
        }
        let {
            mode: DA,
            notification: mA
        } = f69({
            permissionModeCli: z,
            dangerouslySkipPermissions: K
        });
        QP0(DA === "bypassPermissions");
        let AA = {};
        if (E && E.length > 0) {
            let U0 = E.map((cA) => cA.trim()).filter((cA) => cA.length > 0),
                iQ = {},
                I1 = [];
            for (let cA of U0) {
                let Y1 = null,
                    g1 = [],
                    I0 = R5(cA);
                if (I0) {
                    let UQ = OPA({
                        configObject: I0,
                        filePath: "command line",
                        expandVars: !0,
                        scope: "dynamic"
                    });
                    if (UQ.config) Y1 = UQ.config.mcpServers;
                    else g1 = UQ.errors
                } else {
                    let UQ = PR0(cA),
                        TB = ZKA({
                            filePath: UQ,
                            expandVars: !0,
                            scope: "dynamic"
                        });
                    if (TB.config) Y1 = TB.config.mcpServers;
                    else g1 = TB.errors
                }
                if (g1.length > 0) I1.push(...g1);
                else if (Y1) iQ = {
                    ...iQ,
                    ...Y1
                }
            }
            if (I1.length > 0) {
                let cA = I1.map((Y1) => `${Y1.path?Y1.path+": ":""}${Y1.message}`).join(`
`);
                throw Error(`Invalid MCP configuration:
${cA}`)
            }
            if (Object.keys(iQ).length > 0) {
                if (Object.keys(iQ).some(GKA)) throw Error(`Invalid MCP configuration: "${Rk}" is a reserved MCP name.`);
                let cA = Ye(iQ, (Y1) => ({
                    ...Y1,
                    scope: "dynamic"
                }));
                AA = {
                    ...AA,
                    ...cA
                }
            }
        }
        let qA = XV1(X.chrome) && zB();
        if (qA) {
            let U0 = kQ();
            try {
                n("tengu_claude_in_chrome_setup", {
                    platform: U0
                });
                let {
                    mcpConfig: iQ,
                    allowedTools: I1,
                    systemPrompt: cA
                } = bw0();
                if (AA = {
                        ...AA,
                        ...iQ
                    }, D.push(...I1), cA) xA = xA ? `${cA}

${xA}` : cA
            } catch (iQ) {
                n("tengu_claude_in_chrome_setup_failed", {
                    platform: U0
                }), k(`[Claude in Chrome] Error: ${iQ}`), t(iQ instanceof Error ? iQ : Error(String(iQ))), console.error("Error: Failed to run with Claude in Chrome."), process.exit(1)
            }
        }
        let $A = X.strictMcpConfig || !1;
        if (KZ0()) {
            if ($A) process.stderr.write(V1.red("You cannot use --strict-mcp-config when an enterprise MCP config is present")), process.exit(1);
            if (AA && !L82(AA)) process.stderr.write(V1.red("You cannot dynamically configure MCP servers when an enterprise MCP config is present")), process.exit(1)
        }
        let KA, CA, {
            toolPermissionContext: kA,
            warnings: fA
        } = h69({
            allowedToolsCli: D,
            disallowedToolsCli: F,
            baseToolsCli: H,
            permissionMode: DA,
            allowDangerouslySkipPermissions: V,
            addDirs: $
        });
        fA.forEach((U0) => {
            console.error(U0)
        }), IK9();
        let {
            servers: Q1
        } = $A ? {
            servers: {}
        } : await LP(), W1 = {
            ...Q1,
            ...AA
        }, MA = {}, tA = {};
        for (let [U0, iQ] of Object.entries(W1)) {
            let I1 = iQ;
            if (I1.type === "sdk") MA[U0] = I1;
            else tA[U0] = I1
        }
        if (x9("action_mcp_configs_loaded"), g && g !== "text" && g !== "stream-json") console.error(`Error: Invalid input format "${g}".`), process.exit(1);
        if (g === "stream-json" && u !== "stream-json") console.error("Error: --input-format=stream-json requires output-format=stream-json."), process.exit(1);
        if (SA) {
            if (g !== "stream-json" || u !== "stream-json") console.error("Error: --sdk-url requires both --input-format=stream-json and --output-format=stream-json."), process.exit(1)
        }
        if (X.replayUserMessages) {
            if (g !== "stream-json" || u !== "stream-json") console.error("Error: --replay-user-messages requires both --input-format=stream-json and --output-format=stream-json."), process.exit(1)
        }
        if (j) {
            if (!RA || u !== "stream-json") hf("Error: --include-partial-messages requires --print and --output-format=stream-json."), process.exit(1)
        }
        if (H.length > 0 && !RA) hf("Error: --tools can only be used with --print mode."), process.exit(1);
        if (X.sessionPersistence === !1 && !RA) hf("Error: --no-session-persistence can only be used with --print mode."), process.exit(1);
        let m1 = await AV7(J || "", g ?? "text");
        x9("action_after_input_prompt");
        let _1 = Mz(kA);
        x9("action_tools_loaded");
        let H0;
        if (Xd2({
                isNonInteractiveSession: RA
            }) && X.jsonSchema) H0 = JSON.parse(X.jsonSchema);
        if (H0) {
            let U0 = aI1(H0);
            if (U0) _1 = [..._1, U0], n("tengu_structured_output_enabled", {
                schema_property_count: Object.keys(H0.properties || {}).length,
                has_required_fields: Boolean(H0.required)
            });
            else n("tengu_structured_output_failure", {
                error: "Invalid JSON schema"
            })
        }
        x9("action_before_setup"), await QF1(TR0(), DA, V, QA, e, R ? J$(R) : void 0), x9("action_after_setup");
        let AQ = X.model === "default" ? Ii() : X.model,
            l0 = L === "default" ? Ii() : L,
            XQ = t1(),
            [k1, MQ] = await Promise.all([Lb(XQ), vy2(XQ)]);
        x9("action_commands_loaded");
        let F1 = [];
        if (b) try {
            let U0 = R5(b);
            if (U0) F1 = WX1(U0, "flagSettings")
        } catch (U0) {
            t(U0 instanceof Error ? U0 : Error(String(U0)))
        }
        let $1 = [...MQ.allAgents, ...F1],
            a1 = {
                ...MQ,
                allAgents: $1,
                activeAgents: Fb($1)
            },
            z0 = S ?? v5().agent,
            m0;
        if (z0) {
            if (m0 = a1.activeAgents.find((U0) => U0.agentType === z0), !m0) k(`Warning: agent "${z0}" not found. Available agents: ${a1.activeAgents.map((U0)=>U0.agentType).join(", ")}. Using default behavior.`)
        }
        if (!RA) {
            if (await NF9(DA, V, k1, qA) && J?.trim().toLowerCase() === "/login") J = ""
        }
        if (process.exitCode !== void 0) {
            k("Graceful shutdown initiated, skipping further initialization");
            return
        }
        if (!RA) {
            let {
                errors: U0
            } = VS(), iQ = U0.filter((I1) => !I1.mcpErrorMetadata);
            if (iQ.length > 0) await yH9(iQ)
        }
        JY2().catch((U0) => t(U0)), ilQ(), Vs2(), zF9(), tH9(q9()), ss2();
        let j0 = n51(tA),
            FA = CA === void 0 && (m1 || RA) ? await j0 : {
                clients: [],
                tools: [],
                commands: []
            },
            OA = KA ? KA : FA.clients,
            X1 = CA ? CA : FA.tools,
            O1 = CA ? [] : FA.commands,
            C1;
        if (CA !== void 0) C1 = new jfA(OA, X1);
        else if (is()) C1 = new jfA(OA, X1), C1.start().then(({
            url: U0
        }) => {
            let iQ = C1.getSecret();
            F6A({
                url: U0,
                key: iQ
            }), k(`[MCP CLI Endpoint] Started at ${U0}`)
        }).catch((U0) => {
            t(U0 instanceof Error ? U0 : Error(String(U0)))
        }), B3(async () => {
            await C1?.stop()
        });
        V3("info", "started"), B3(async () => {
            V3("info", "exited")
        }), BV7({
            hasInitialPrompt: Boolean(J),
            hasStdin: Boolean(m1),
            verbose: s,
            debug: I,
            debugToStderr: W,
            print: c ?? !1,
            outputFormat: u ?? "text",
            inputFormat: g ?? "text",
            numAllowedTools: D.length,
            numDisallowedTools: F.length,
            mcpClientCount: Object.keys(W1).length,
            worktreeEnabled: QA,
            skipWebFetchPreflight: v5().skipWebFetchPreflight,
            githubActionInputs: process.env.GITHUB_ACTION_INPUTS,
            dangerouslySkipPermissionsPassed: K ?? !1,
            modeIsBypass: DA === "bypassPermissions",
            allowDangerouslySkipPermissionsPassed: V,
            systemPromptFlag: EA ? X.systemPromptFile ? "file" : "flag" : void 0,
            appendSystemPromptFlag: xA ? X.appendSystemPromptFile ? "file" : "flag" : void 0
        }), py2(tA, kA), n71(null, "initialization"), uK7(), dK7(), await zQ2(), x9("action_after_plugins_init"), e62();
        let z1 = AQ;
        if (!z1 && m0?.model && m0.model !== "inherit") z1 = $K(m0.model);
        if (ut(z1), RA) {
            if (u === "stream-json" || u === "json") EP0(!0);
            C6A(), XR0();
            let U0 = v ? [] : k1.filter((I1) => I1.type === "prompt" && !I1.disableNonInteractive || I1.type === "local" && I1.supportsNonInteractive),
                iQ = gs();
            if (iQ = {
                    ...iQ,
                    mcp: {
                        ...iQ.mcp,
                        clients: OA,
                        commands: O1,
                        tools: X1
                    },
                    toolPermissionContext: kA
                }, kA.mode === "bypassPermissions" || V) g69(kA);
            if (X.sessionPersistence === !1) BP0(!0);
            nD9(m1, async () => iQ, (I1) => {
                let cA = iQ;
                iQ = I1(iQ), Jp({
                    newState: iQ,
                    oldState: cA
                })
            }, U0, _1, MA, a1.activeAgents, {
                continue: X.continue,
                resume: X.resume,
                verbose: s,
                outputFormat: u,
                jsonSchema: H0,
                permissionPromptToolName: X.permissionPromptTool,
                allowedTools: D,
                maxThinkingTokens: X.maxThinkingTokens,
                maxTurns: X.maxTurns,
                maxBudgetUsd: X.maxBudgetUsd,
                systemPrompt: EA,
                appendSystemPrompt: xA,
                userSpecifiedModel: AQ,
                fallbackModel: l0,
                sdkBetas: N.length > 0 ? N : void 0,
                teleport: _A,
                sdkUrl: SA,
                replayUserMessages: X.replayUserMessages,
                includePartialMessages: j,
                forkSession: X.forkSession || !1,
                resumeSessionAt: X.resumeSessionAt || void 0,
                rewindFiles: X.rewindFiles,
                enableAuthStatus: X.enableAuthStatus
            });
            return
        }
        let Y0 = eK7(!1);
        sZ0(), n("tengu_startup_manual_model_config", {
            cli_flag: X.model,
            env_var: process.env.ANTHROPIC_MODEL,
            settings_file: (v5() || {}).model,
            subscriptionType: O6(),
            agent: z0
        });
        let Z0 = X.model || process.env.ANTHROPIC_MODEL || v5().model;
        if (zB() && !UM() && Z0 !== void 0 && wrA(Z0)) console.error(V1.yellow("Your plan doesn't include Opus in Claude Code. You can turn on /extra-usage or /upgrade to Max to access it. The current model is now Sonnet."));
        yT0(qrA() || null);
        let J0 = bhA(),
            $Q = $K(J0 ?? Ii()),
            yB = MV1($Q),
            QB = [];
        if (mA) QB.push({
            key: "permission-mode-notification",
            text: mA,
            priority: "high"
        });
        if (yB) QB.push({
            key: "model-deprecation-warning",
            text: yB,
            color: "warning",
            priority: "high"
        });
        let R2 = h0(),
            B2 = {
                ...kA,
                mode: gK7?.isPlanModeRequired() ? "plan" : kA.mode
            },
            L0 = {
                settings: v5(),
                tasks: {},
                verbose: s ?? b1().verbose ?? !1,
                mainLoopModel: J0,
                mainLoopModelForSession: null,
                showExpandedTodos: b1().showExpandedTodos ?? !1,
                toolPermissionContext: B2,
                agent: m0?.agentType,
                agentDefinitions: a1,
                mcp: {
                    clients: [],
                    tools: [],
                    commands: [],
                    resources: {}
                },
                plugins: {
                    enabled: [],
                    disabled: [],
                    commands: [],
                    agents: [],
                    errors: [],
                    installationStatus: {
                        marketplaces: [],
                        plugins: []
                    }
                },
                statusLineText: void 0,
                notifications: {
                    current: null,
                    queue: QB
                },
                elicitation: {
                    queue: []
                },
                todos: {
                    [R2]: vm(R2)
                },
                fileHistory: {
                    snapshots: [],
                    trackedFiles: new Set
                },
                thinkingEnabled: OX1(),
                promptSuggestionEnabled: qX1(),
                feedbackSurvey: {
                    timeLastShown: null,
                    submitCountAtLastAppearance: null
                },
                sessionHooks: {},
                inbox: {
                    messages: []
                },
                promptSuggestion: {
                    text: null,
                    promptId: null,
                    shownAt: 0,
                    acceptedAt: 0,
                    generationRequestId: null
                },
                promptCoaching: {
                    tip: null,
                    shownAt: 0
                },
                queuedCommands: [],
                workerPermissions: {
                    queue: [],
                    selectedIndex: 0
                },
                workerSandboxPermissions: {
                    queue: [],
                    selectedIndex: 0
                },
                pendingWorkerRequest: null,
                pendingSandboxRequest: null,
                gitDiff: {
                    stats: null,
                    perFileStats: new Map,
                    hunks: new Map,
                    lastUpdated: 0
                }
            },
            S0 = CA ? [] : X1;
        if (cK7(), X.continue) try {
            n("tengu_continue", {});
            let U0 = await vo(void 0, void 0);
            if (!U0) console.error("No conversation found to continue"), process.exit(1);
            if (!X.forkSession) {
                if (U0.sessionId) gq(tN(U0.sessionId)), await MR(), FqA(U0.sessionId)
            }
            await c3(b5.default.createElement(C5, {
                initialState: L0,
                onChangeAppState: Jp
            }, b5.default.createElement(mDA, {
                debug: I || W,
                initialPrompt: m1,
                commands: [...k1, ...O1],
                initialTools: S0,
                initialMessages: U0.messages,
                initialFileHistorySnapshots: U0.fileHistorySnapshots,
                mcpClients: OA,
                dynamicMcpConfig: AA,
                mcpCliEndpoint: C1,
                autoConnectIdeFlag: M,
                strictMcpConfig: $A,
                systemPrompt: EA,
                appendSystemPrompt: xA,
                mainThreadAgentDefinition: m0,
                disableSlashCommands: v
            })), Y0)
        } catch (U0) {
            t(U0 instanceof Error ? U0 : Error(String(U0))), process.exit(1)
        } else if (X.resume || _A || YA) {
            let U0 = null,
                iQ = void 0,
                I1 = J$(X.resume),
                cA = void 0;
            if (X.resume && typeof X.resume === "string" && !I1) {
                let Y1 = X.resume.trim();
                if (Y1) {
                    let g1 = await FWA(Y1, {
                        exact: !0
                    });
                    if (g1.length === 1) I1 = rJ(g1[0]) ?? null;
                    else cA = Y1
                }
            }
            if (YA) {
                n("tengu_remote_create_session", {
                    description_length: String(YA.length)
                });
                let Y1 = await Dj2(YA, new AbortController().signal);
                if (!Y1) n("tengu_remote_create_session_error", {
                    error: "unable_to_create_session"
                }), process.stderr.write(V1.red(`Error: Unable to create remote session
`)), await j8(1), process.exit(1);
                n("tengu_remote_create_session_success", {
                    session_id: Y1.id
                }), process.stdout.write(`Created remote session: ${Y1.title}
`), process.stdout.write(`View: https://claude.ai/code/${Y1.id}?m=0
`), process.stdout.write(`Resume with: claude --teleport ${Y1.id}
`), await j8(0), process.exit(0)
            } else if (_A) {
                if (_A === !0 || _A === "") {
                    n("tengu_teleport_interactive_mode", {});
                    let Y1 = await DF9();
                    if (!Y1) await j8(0), process.exit(0);
                    let {
                        branchError: g1
                    } = await HHA(Y1.branch);
                    U0 = VHA(Y1.log, g1)
                } else if (typeof _A === "string") {
                    n("tengu_teleport_resume_session", {
                        mode: "direct"
                    });
                    try {
                        let Y1 = await RTA(_A),
                            g1 = await CH0(Y1);
                        if (g1.status === "mismatch" || g1.status === "not_in_repo") {
                            let UQ = g1.sessionRepo;
                            if (UQ) {
                                let TB = vV9(UQ),
                                    m2 = kV9(TB);
                                if (m2.length > 0) {
                                    let tB = await new Promise(async (W4) => {
                                        let {
                                            unmount: s2
                                        } = await c3(b5.default.createElement(C5, null, b5.default.createElement(GF9, {
                                            targetRepo: UQ,
                                            initialPaths: m2,
                                            onSelectPath: (Z4) => {
                                                s2(), W4(Z4)
                                            },
                                            onCancel: () => {
                                                s2(), W4(null)
                                            }
                                        })), {
                                            exitOnCtrlC: !1
                                        })
                                    });
                                    if (tB) process.chdir(tB), kL(tB), NT0(tB);
                                    else await j8(0)
                                } else throw new DV(`You must run claude --teleport ${_A} from a checkout of ${UQ}.`, V1.red(`You must run claude --teleport ${_A} from a checkout of ${V1.bold(UQ)}.
`))
                            }
                        } else if (g1.status === "error") throw new DV(g1.errorMessage || "Failed to validate session", V1.red(`Error: ${g1.errorMessage||"Failed to validate session"}
`));
                        await $J1();
                        let I0 = await JF9(_A);
                        nhA({
                            sessionId: _A
                        }), U0 = I0.messages
                    } catch (Y1) {
                        if (Y1 instanceof DV) process.stderr.write(Y1.formattedMessage + `
`);
                        else t(Y1 instanceof Error ? Y1 : Error(String(Y1))), process.stderr.write(V1.red(`Error: ${Y1 instanceof Error?Y1.message:String(Y1)}
`));
                        await j8(1)
                    }
                }
            }
            if (I1) {
                let Y1 = I1;
                try {
                    let g1 = await vo(Y1, void 0);
                    if (!g1) console.error(`No conversation found with session ID: ${Y1}`), process.exit(1);
                    if (U0 = g1.messages, iQ = g1.fileHistorySnapshots, n("tengu_session_resumed", {
                            entrypoint: "cli_flag"
                        }), !X.forkSession) gq(tN(Y1)), await MR(), FqA(Y1)
                } catch (g1) {
                    t(g1 instanceof Error ? g1 : Error(String(g1))), console.error(`Failed to resume session ${Y1}`), process.exit(1)
                }
            }
            if (Array.isArray(U0)) await c3(b5.default.createElement(C5, {
                initialState: L0,
                onChangeAppState: Jp
            }, b5.default.createElement(mDA, {
                debug: I || W,
                initialPrompt: m1,
                commands: [...k1, ...O1],
                initialTools: S0,
                initialMessages: U0,
                initialFileHistorySnapshots: iQ,
                mcpClients: OA,
                dynamicMcpConfig: AA,
                mcpCliEndpoint: C1,
                autoConnectIdeFlag: M,
                strictMcpConfig: $A,
                systemPrompt: EA,
                appendSystemPrompt: xA,
                mainThreadAgentDefinition: m0,
                disableSlashCommands: v
            })), Y0);
            else {
                let Y1 = await Bn(nQ());
                await c3(b5.default.createElement(bH9, {
                    commands: [...k1, ...O1],
                    debug: I || W,
                    worktreePaths: Y1,
                    initialTools: S0,
                    mcpClients: OA,
                    dynamicMcpConfig: AA,
                    mcpCliEndpoint: C1,
                    appState: L0,
                    onChangeAppState: Jp,
                    strictMcpConfig: $A,
                    systemPrompt: EA,
                    appendSystemPrompt: xA,
                    initialSearchQuery: cA,
                    disableSlashCommands: v
                }), Y0)
            }
        } else {
            let U0 = await KL("startup");
            x9("action_after_hooks"), await c3(b5.default.createElement(C5, {
                initialState: L0,
                onChangeAppState: Jp
            }, b5.default.createElement(mDA, {
                debug: I || W,
                commands: [...k1, ...O1],
                initialPrompt: m1,
                initialTools: S0,
                initialMessages: U0,
                mcpClients: OA,
                dynamicMcpConfig: AA,
                autoConnectIdeFlag: M,
                strictMcpConfig: $A,
                systemPrompt: EA,
                appendSystemPrompt: xA,
                mcpCliEndpoint: C1,
                mainThreadAgentDefinition: m0,
                disableSlashCommands: v
            })), Y0)
        }
    }).version(`${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION} (Claude Code)`, "-v, --version", "Output the version number"), A.addOption(new eK("--sdk-url <url>", "Use remote WebSocket endpoint for SDK I/O streaming (only with -p and stream-json format)").hideHelp()), A.addOption(new eK("--teleport [session]", "Resume a teleport session, optionally specify session ID").hideHelp()), A.addOption(new eK("--remote <description>", "Create a remote session with the given description").hideHelp());
    let Q = A.command("mcp").description("Configure and manage MCP servers").helpOption("-h, --help", "Display help for command");
    Q.command("serve").description("Start the Claude Code MCP server").helpOption("-h, --help", "Display help for command").option("-d, --debug", "Enable debug mode", () => !0).option("--verbose", "Override verbose mode setting from config", () => !0).action(async ({
        debug: J,
        verbose: X
    }) => {
        let I = TR0();
        if (n("tengu_mcp_start", {}), !AF1(I)) console.error(`Error: Directory ${I} does not exist`), process.exit(1);
        try {
            await QF1(I, "default", !1, !1, void 0), await gH9(I, J ?? !1, X ?? !1)
        } catch (W) {
            console.error("Error: Failed to start MCP server:", W), process.exit(1)
        }
    }), Q.command("add <name> <commandOrUrl> [args...]").description(`Add an MCP server to Claude Code.

Examples:
  # Add HTTP server:
  claude mcp add --transport http sentry https://mcp.sentry.dev/mcp

  # Add SSE server:
  claude mcp add --transport sse asana https://mcp.asana.com/sse

  # Add stdio server:
  claude mcp add --transport stdio airtable --env AIRTABLE_API_KEY=YOUR_KEY -- npx -y airtable-mcp-server`).option("-s, --scope <scope>", "Configuration scope (local, user, or project)", "local").option("-t, --transport <transport>", "Transport type (stdio, sse, http). Defaults to stdio if not specified.").option("-e, --env <env...>", "Set environment variables (e.g. -e KEY=value)").option("-H, --header <header...>", 'Set WebSocket headers (e.g. -H "X-Api-Key: abc123" -H "X-Custom: value")').helpOption("-h, --help", "Display help for command").action(async (J, X, I, W) => {
        if (!J) console.error("Error: Server name is required."), console.error("Usage: claude mcp add <name> <command> [args...]"), process.exit(1);
        else if (!X) console.error("Error: Command is required when server name is provided."), console.error("Usage: claude mcp add <name> <command> [args...]"), process.exit(1);
        try {
            let K = NfA(W.scope),
                V = gK9(W.transport),
                H = W.transport !== void 0,
                D = X.startsWith("http://") || X.startsWith("https://") || X.startsWith("localhost") || X.endsWith("/sse") || X.endsWith("/mcp");
            if (n("tengu_mcp_add", {
                    type: V,
                    scope: K,
                    source: "command",
                    transport: V,
                    transportExplicit: H,
                    looksLikeUrl: D
                }), V === "sse") {
                if (!X) console.error("Error: URL is required for SSE transport."), process.exit(1);
                let F = W.header ? bM0(W.header) : void 0;
                if ($2A(J, {
                        type: "sse",
                        url: X,
                        headers: F
                    }, K), process.stdout.write(`Added SSE MCP server ${J} with URL: ${X} to ${K} config
`), F) process.stdout.write(`Headers: ${JSON.stringify(F,null,2)}
`)
            } else if (V === "http") {
                if (!X) console.error("Error: URL is required for HTTP transport."), process.exit(1);
                let F = W.header ? bM0(W.header) : void 0;
                if ($2A(J, {
                        type: "http",
                        url: X,
                        headers: F
                    }, K), process.stdout.write(`Added HTTP MCP server ${J} with URL: ${X} to ${K} config
`), F) process.stdout.write(`Headers: ${JSON.stringify(F,null,2)}
`)
            } else {
                if (!H && D) process.stderr.write(`
Warning: The command "${X}" looks like a URL, but is being interpreted as a stdio server as --transport was not specified.
`), process.stderr.write(`If this is an HTTP server, use: claude mcp add --transport http ${J} ${X}
`), process.stderr.write(`If this is an SSE server, use: claude mcp add --transport sse ${J} ${X}
`);
                let F = h_0(W.env);
                $2A(J, {
                    type: "stdio",
                    command: X,
                    args: I || [],
                    env: F
                }, K), process.stdout.write(`Added stdio MCP server ${J} with command: ${X} ${(I||[]).join(" ")} to ${K} config
`)
            }
            process.stdout.write(`File modified: ${lL(K)}
`), process.exit(0)
        } catch (K) {
            console.error(K.message), process.exit(1)
        }
    }), Q.command("remove <name>").description("Remove an MCP server").option("-s, --scope <scope>", "Configuration scope (local, user, or project) - if not specified, removes from whichever scope it exists in").helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        try {
            if (X.scope) {
                let D = NfA(X.scope);
                n("tengu_mcp_delete", {
                    name: J,
                    scope: D
                }), WZ0(J, D), process.stdout.write(`Removed MCP server ${J} from ${D} config
`), process.stdout.write(`File modified: ${lL(D)}
`), process.exit(0)
            }
            let I = dG(),
                W = b1(),
                {
                    servers: K
                } = $W("project"),
                V = !!K[J],
                H = [];
            if (I.mcpServers?.[J]) H.push("local");
            if (V) H.push("project");
            if (W.mcpServers?.[J]) H.push("user");
            if (H.length === 0) process.stderr.write(`No MCP server found with name: "${J}"
`), process.exit(1);
            else if (H.length === 1) {
                let D = H[0];
                n("tengu_mcp_delete", {
                    name: J,
                    scope: D
                }), WZ0(J, D), process.stdout.write(`Removed MCP server "${J}" from ${D} config
`), process.stdout.write(`File modified: ${lL(D)}
`), process.exit(0)
            } else process.stderr.write(`MCP server "${J}" exists in multiple scopes:
`), H.forEach((D) => {
                process.stderr.write(`  - ${r4A(D)} (${lL(D)})
`)
            }), process.stderr.write(`
To remove from a specific scope, use:
`), H.forEach((D) => {
                process.stderr.write(`  claude mcp remove "${J}" -s ${D}
`)
            }), process.exit(1)
        } catch (I) {
            process.stderr.write(`${I.message}
`), process.exit(1)
        }
    }), Q.command("list").description("List configured MCP servers").helpOption("-h, --help", "Display help for command").action(async () => {
        n("tengu_mcp_list", {});
        let {
            servers: J
        } = await LP();
        if (Object.keys(J).length === 0) console.log("No MCP servers configured. Use `claude mcp add` to add a server.");
        else {
            console.log(`Checking MCP server health...
`);
            for (let [X, I] of Object.entries(J)) {
                let W = await wF9(X, I);
                if (I.type === "sse") console.log(`${X}: ${I.url} (SSE) - ${W}`);
                else if (I.type === "http") console.log(`${X}: ${I.url} (HTTP) - ${W}`);
                else if (!I.type || I.type === "stdio") {
                    let K = Array.isArray(I.args) ? I.args : [];
                    console.log(`${X}: ${I.command} ${K.join(" ")} - ${W}`)
                }
            }
        }
        process.exit(0)
    }), Q.command("get <name>").description("Get details about an MCP server").helpOption("-h, --help", "Display help for command").action(async (J) => {
        n("tengu_mcp_get", {
            name: J
        });
        let X = YKA(J);
        if (!X) console.error(`No MCP server found with name: ${J}`), process.exit(1);
        console.log(`${J}:`), console.log(`  Scope: ${r4A(X.scope)}`);
        let I = await wF9(J, X);
        if (console.log(`  Status: ${I}`), X.type === "sse") {
            if (console.log("  Type: sse"), console.log(`  URL: ${X.url}`), X.headers) {
                console.log("  Headers:");
                for (let [W, K] of Object.entries(X.headers)) console.log(`    ${W}: ${K}`)
            }
        } else if (X.type === "http") {
            if (console.log("  Type: http"), console.log(`  URL: ${X.url}`), X.headers) {
                console.log("  Headers:");
                for (let [W, K] of Object.entries(X.headers)) console.log(`    ${W}: ${K}`)
            }
        } else if (X.type === "stdio") {
            console.log("  Type: stdio"), console.log(`  Command: ${X.command}`);
            let W = Array.isArray(X.args) ? X.args : [];
            if (console.log(`  Args: ${W.join(" ")}`), X.env) {
                console.log("  Environment:");
                for (let [K, V] of Object.entries(X.env)) console.log(`    ${K}=${V}`)
            }
        }
        console.log(`
To remove this server, run: claude mcp remove "${J}" -s ${X.scope}`), process.exit(0)
    }), Q.command("add-json <name> <json>").description("Add an MCP server (stdio or SSE) with a JSON string").option("-s, --scope <scope>", "Configuration scope (local, user, or project)", "local").helpOption("-h, --help", "Display help for command").action(async (J, X, I) => {
        try {
            let W = NfA(I.scope),
                K = R5(X);
            $2A(J, K, W);
            let V = K && typeof K === "object" && "type" in K ? String(K.type || "stdio") : "stdio";
            n("tengu_mcp_add", {
                scope: W,
                source: "json",
                type: V
            }), console.log(`Added ${V} MCP server ${J} to ${W} config`), process.exit(0)
        } catch (W) {
            console.error(W.message), process.exit(1)
        }
    }), Q.command("add-from-claude-desktop").description("Import MCP servers from Claude Desktop (Mac and WSL only)").option("-s, --scope <scope>", "Configuration scope (local, user, or project)", "local").helpOption("-h, --help", "Display help for command").action(async (J) => {
        try {
            let X = NfA(J.scope),
                I = kQ();
            n("tengu_mcp_add", {
                scope: X,
                platform: I,
                source: "desktop"
            });
            let W = WH9();
            if (Object.keys(W).length === 0) console.log("No MCP servers found in Claude Desktop configuration or configuration file does not exist."), process.exit(0);
            let {
                unmount: K
            } = await c3(b5.default.createElement(C5, null, b5.default.createElement(JH9, {
                servers: W,
                scope: X,
                onDone: () => {
                    K()
                }
            })), {
                exitOnCtrlC: !0
            })
        } catch (X) {
            console.error(X.message), process.exit(1)
        }
    }), Q.command("reset-project-choices").description("Reset all approved and rejected project-scoped (.mcp.json) servers within this project").helpOption("-h, --help", "Display help for command").action(async () => {
        n("tengu_mcp_reset_mcpjson_choices", {}), hZ((J) => ({
            ...J,
            enabledMcpjsonServers: [],
            disabledMcpjsonServers: [],
            enableAllProjectMcpServers: !1
        })), console.log("All project-scoped (.mcp.json) server approvals and rejections have been reset."), console.log("You will be prompted for approval next time you start Claude Code."), process.exit(0)
    });

    function B(J, X) {
        t(J instanceof Error ? J : Error(String(J))), console.error(`${G1.cross} Failed to ${X}: ${J instanceof Error?J.message:String(J)}`), process.exit(1)
    }
    let G = A.command("plugin").description("Manage Claude Code plugins").helpOption("-h, --help", "Display help for command");
    G.command("validate <path>").description("Validate a plugin or marketplace manifest").helpOption("-h, --help", "Display help for command").action((J) => {
        try {
            let X = rH1(J);
            if (console.log(`Validating ${X.fileType} manifest: ${X.filePath}
`), X.errors.length > 0) console.log(`${G1.cross} Found ${X.errors.length} error${X.errors.length===1?"":"s"}:
`), X.errors.forEach((I) => {
                console.log(`  ${G1.pointer} ${I.path}: ${I.message}`)
            }), console.log("");
            if (X.warnings.length > 0) console.log(`${G1.warning} Found ${X.warnings.length} warning${X.warnings.length===1?"":"s"}:
`), X.warnings.forEach((I) => {
                console.log(`  ${G1.pointer} ${I.path}: ${I.message}`)
            }), console.log("");
            if (X.success) {
                if (X.warnings.length > 0) console.log(`${G1.tick} Validation passed with warnings`);
                else console.log(`${G1.tick} Validation passed`);
                process.exit(0)
            } else console.log(`${G1.cross} Validation failed`), process.exit(1)
        } catch (X) {
            t(X instanceof Error ? X : Error(String(X))), console.error(`${G1.cross} Unexpected error during validation: ${X instanceof Error?X.message:String(X)}`), process.exit(2)
        }
    });
    let Z = G.command("marketplace").description("Manage Claude Code marketplaces").helpOption("-h, --help", "Display help for command");
    Z.command("add <source>").description("Add a marketplace from a URL, path, or GitHub repo").helpOption("-h, --help", "Display help for command").action(async (J) => {
        try {
            let X = nH1(J);
            if (!X) console.error(`${G1.cross} Invalid marketplace source format. Try: owner/repo, https://..., or ./path`), process.exit(1);
            if ("error" in X) console.error(`${G1.cross} ${X.error}`), process.exit(1);
            let I = X;
            console.log("Adding marketplace...");
            let {
                name: W
            } = await FP(I, (V) => {
                console.log(V)
            });
            sZ();
            let K = I.source;
            if (I.source === "github") K = I.repo;
            n("tengu_marketplace_added", {
                source_type: K
            }), console.log(`${G1.tick} Successfully added marketplace: ${W}`), process.exit(0)
        } catch (X) {
            B(X, "add marketplace")
        }
    }), Z.command("list").description("List all configured marketplaces").helpOption("-h, --help", "Display help for command").action(async () => {
        try {
            let J = await t3(),
                X = Object.keys(J);
            if (X.length === 0) console.log("No marketplaces configured"), process.exit(0);
            console.log(`Configured marketplaces:
`), X.forEach((I) => {
                let W = J[I];
                if (console.log(`  ${G1.pointer} ${I}`), W?.source) {
                    let K = W.source;
                    if (K.source === "github") console.log(`    Source: GitHub (${K.repo})`);
                    else if (K.source === "git") console.log(`    Source: Git (${K.url})`);
                    else if (K.source === "url") console.log(`    Source: URL (${K.url})`);
                    else if (K.source === "directory") console.log(`    Source: Directory (${K.path})`);
                    else if (K.source === "file") console.log(`    Source: File (${K.path})`)
                }
                console.log("")
            }), process.exit(0)
        } catch (J) {
            B(J, "list marketplaces")
        }
    }), Z.command("remove <name>").alias("rm").description("Remove a configured marketplace").helpOption("-h, --help", "Display help for command").action(async (J) => {
        try {
            await M31(J), sZ(), n("tengu_marketplace_removed", {
                marketplace_name: J
            }), console.log(`${G1.tick} Successfully removed marketplace: ${J}`), process.exit(0)
        } catch (X) {
            B(X, "remove marketplace")
        }
    }), Z.command("update [name]").description("Update marketplace(s) from their source - updates all if no name specified").helpOption("-h, --help", "Display help for command").action(async (J) => {
        try {
            if (J) console.log(`Updating marketplace: ${J}...`), await ga(J, (X) => {
                console.log(X)
            }), sZ(), n("tengu_marketplace_updated", {
                marketplace_name: J
            }), console.log(`${G1.tick} Successfully updated marketplace: ${J}`), process.exit(0);
            else {
                let X = await t3(),
                    I = Object.keys(X);
                if (I.length === 0) console.log("No marketplaces configured"), process.exit(0);
                console.log(`Updating ${I.length} marketplace(s)...`), await IQ2(), sZ(), n("tengu_marketplace_updated_all", {
                    count: I.length
                }), console.log(`${G1.tick} Successfully updated ${I.length} marketplace(s)`), process.exit(0)
            }
        } catch (X) {
            B(X, "update marketplace(s)")
        }
    }), G.command("install <plugin>").alias("i").description("Install a plugin from available marketplaces (use plugin@marketplace for specific marketplace)").option("-s, --scope <scope>", "Installation scope: user, project, or local", "user").helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        let I = X.scope || "user";
        if (!v$.includes(I)) console.error(`Invalid scope: ${I}. Must be one of: ${v$.join(", ")}.`), process.exit(1);
        n("tengu_plugin_install_command", {
            plugin: J,
            scope: I
        }), await mH9(J, I)
    }), G.command("uninstall <plugin>").alias("remove").alias("rm").description("Uninstall an installed plugin").option("-s, --scope <scope>", "Uninstall from scope: user, project, or local", "user").helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        let I = X.scope || "user";
        if (!v$.includes(I)) console.error(`Invalid scope: ${I}. Must be one of: ${v$.join(", ")}.`), process.exit(1);
        n("tengu_plugin_uninstall_command", {
            plugin: J,
            scope: I
        }), await dH9(J, I)
    }), G.command("enable <plugin>").description("Enable a disabled plugin").option("-s, --scope <scope>", `Installation scope: ${v$.join(", ")} (default: user)`).helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        let I = "user";
        if (X.scope) {
            if (!v$.includes(X.scope)) process.stderr.write(`Invalid scope "${X.scope}". Valid scopes: ${v$.join(", ")}
`), process.exit(1);
            I = X.scope
        }
        n("tengu_plugin_enable_command", {
            plugin: J,
            scope: I
        }), await pH9(J, I)
    }), G.command("disable <plugin>").description("Disable an enabled plugin").option("-s, --scope <scope>", `Installation scope: ${v$.join(", ")} (default: user)`).helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        let I = "user";
        if (X.scope) {
            if (!v$.includes(X.scope)) process.stderr.write(`Invalid scope "${X.scope}". Valid scopes: ${v$.join(", ")}
`), process.exit(1);
            I = X.scope
        }
        n("tengu_plugin_disable_command", {
            plugin: J,
            scope: I
        }), await cH9(J, I)
    }), G.command("update <plugin>").description("Update a plugin to the latest version (restart required to apply)").option("-s, --scope <scope>", `Installation scope: ${tkA.join(", ")} (default: user)`).helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        n("tengu_plugin_update_command", {});
        let I = "user";
        if (X.scope) {
            if (!tkA.includes(X.scope)) process.stderr.write(`Invalid scope "${X.scope}". Valid scopes: ${tkA.join(", ")}
`), process.exit(1);
            I = X.scope
        }
        await lH9(J, I)
    }), A.command("setup-token").description("Set up a long-lived authentication token (requires Claude subscription)").helpOption("-h, --help", "Display help for command").action(async () => {
        if (n("tengu_setup_token_command", {}), await $I(), !pU()) process.stderr.write(V1.yellow(`Warning: You already have authentication configured via environment variable or API key helper.
`)), process.stderr.write(V1.yellow(`The setup-token command will create a new OAuth token which you can use instead.
`));
        await new Promise(async (J) => {
            let {
                unmount: X
            } = await c3(b5.default.createElement(C5, {
                onChangeAppState: Jp
            }, b5.default.createElement(T, {
                flexDirection: "column",
                gap: 1
            }, b5.default.createElement(Si, {
                items: [b5.default.createElement(nD1, {
                    key: "welcome"
                })]
            }, (I) => I), b5.default.createElement(Fr, {
                onDone: () => {
                    X(), J()
                },
                mode: "setup-token",
                startingMessage: "This will guide you through long-lived (1-year) auth token setup for your Claude account. Claude subscription required."
            }))))
        }), process.exit(0)
    });

    function Y({
        onDone: J
    }) {
        return AV1(), b5.default.createElement(FH1, {
            onDone: J
        })
    }
    return A.command("doctor").description("Check the health of your Claude Code auto-updater").helpOption("-h, --help", "Display help for command").action(async () => {
        n("tengu_doctor_command", {}), await new Promise(async (J) => {
            let {
                unmount: X
            } = await c3(b5.default.createElement(C5, null, b5.default.createElement(pW1, {
                dynamicMcpConfig: void 0,
                isStrictMcpConfig: !1
            }, b5.default.createElement(Y, {
                onDone: () => {
                    X(), J()
                }
            }))), {
                exitOnCtrlC: !1
            })
        }), process.exit(0)
    }), A.command("update").description("Check for updates and install if available").helpOption("-h, --help", "Display help for command").action(sD9), A.command("install [target]").description("Install Claude Code native build. Use [target] to specify version (stable, latest, or specific version)").option("--force", "Force installation even if already installed").helpOption("-h, --help", "Display help for command").action(async (J, X) => {
        await QF1(TR0(), "default", !1, !1, void 0), await new Promise((I) => {
            let W = [];
            if (J) W.push(J);
            if (X.force) W.push("--force");
            QF9.call((K) => {
                I(), process.exit(K.includes("failed") ? 1 : 0)
            }, {}, W)
        })
    }), x9("run_before_parse"), await A.parseAsync(process.argv), x9("run_after_parse"), x9("main_after_run"), NP0(), A
}
