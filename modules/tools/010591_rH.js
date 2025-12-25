var rH = O(() => {
    o2();
    X89();
    Qq();
    c1();
    FY();
    J0A();
    K2();
    AB();
    aN();
    FSA();
    Fw();
    KbA();
    DI();
    IL();
    y0A();
    J50();
    Im();
    uX1();
    oq0();
    F8();
    wY();
    N0();
    o0();
    KZ();
    IP();
    m81();
    DB();
    j50();
    SJ();
    z89();
    KbA();
    Rq0();
    Sb();
    BD();
    rq0 = l(JA(), 1), v97 = new Set(["find", "grep", "rg", "ag", "ack", "locate", "which", "whereis"]), k97 = new Set(["cat", "head", "tail", "less", "more", "wc", "stat", "file", "ls", "tree", "du"]);
    f97 = ["sleep"], $89 = m.strictObject({
        command: m.string().describe("The command to execute"),
        timeout: m.number().optional().describe(`Optional timeout in milliseconds (max ${xV1()})`),
        description: m.string().optional().describe(`Clear, concise description of what this command does in 5-10 words, in active voice. Examples:
Input: ls
Output: List files in current directory

Input: git status
Output: Show working tree status

Input: npm install
Output: Install package dependencies

Input: mkdir foo
Output: Create directory 'foo'`),
        run_in_background: m.boolean().optional().describe("Set to true to run this command in the background. Use TaskOutput to read the output later."),
        dangerouslyDisableSandbox: m.boolean().optional().describe("Set this to true to dangerously override sandbox mode and run commands without sandboxing.")
    }), h97 = ["npm", "yarn", "pnpm", "node", "python", "python3", "go", "cargo", "make", "docker", "terraform", "webpack", "vite", "jest", "pytest", "curl", "wget", "build", "test", "serve", "watch", "dev"];
    g97 = m.object({
        stdout: m.string().describe("The standard output of the command"),
        stderr: m.string().describe("The standard error output of the command"),
        summary: m.string().optional().describe("Summarized output when available"),
        rawOutputPath: m.string().optional().describe("Path to raw output file when summarized"),
        interrupted: m.boolean().describe("Whether the command was interrupted"),
        isImage: m.boolean().optional().describe("Flag to indicate if stdout contains image data"),
        backgroundTaskId: m.string().optional().describe("ID of the background task if command is running in background"),
        dangerouslyDisableSandbox: m.boolean().optional().describe("Flag to indicate if sandbox mode was overridden"),
        returnCodeInterpretation: m.string().optional().describe("Semantic interpretation for non-error exit codes with special meaning"),
        structuredContent: m.array(m.any()).optional().describe("Structured content blocks from mcp-cli commands")
    });
    M9 = {
        name: O4,
        strict: !0,
        async description({
            description: A
        }) {
            return A || "Run shell command"
        },
        async prompt() {
            return f99()
        },
        isConcurrencySafe(A) {
            return this.isReadOnly(A)
        },
        isReadOnly(A) {
            return F89(A).behavior === "allow"
        },
        isSearchOrReadCommand(A) {
            let Q = $89.safeParse(A);
            if (!Q.success) return {
                isSearch: !1,
                isRead: !1
            };
            return b97(Q.data.command)
        },
        inputSchema: $89,
        outputSchema: g97,
        userFacingName(A) {
            if (!A) return "Bash";
            return mHA(A) && F0(process.env.CLAUDE_CODE_BASH_SANDBOX_SHOW_INDICATOR) ? "SandboxedBash" : "Bash"
        },
        getToolUseSummary(A) {
            if (!A?.command) return null;
            let {
                command: Q,
                description: B
            } = A;
            if (B) return B;
            return r5(Q, Wk)
        },
        isEnabled() {
            return !0
        },
        async checkPermissions(A, Q) {
            return await OE0(A, Q)
        },
        renderToolUseMessage: g99,
        renderToolUseTag: u99,
        renderToolUseRejectedMessage: m99,
        renderToolUseProgressMessage: d99,
        renderToolUseQueuedMessage: p99,
        renderToolResultMessage: c99,
        mapToolResultToToolResultBlockParam({
            interrupted: A,
            stdout: Q,
            stderr: B,
            summary: G,
            isImage: Z,
            backgroundTaskId: Y,
            structuredContent: J
        }, X) {
            if (J && J.length > 0) return {
                tool_use_id: X,
                type: "tool_result",
                content: J
            };
            if (Z) {
                let V = Q.trim().match(/^data:([^;]+);base64,(.+)$/);
                if (V) {
                    let H = V[1],
                        D = V[2];
                    return {
                        tool_use_id: X,
                        type: "tool_result",
                        content: [{
                            type: "image",
                            source: {
                                type: "base64",
                                media_type: H || "image/jpeg",
                                data: D || ""
                            }
                        }]
                    }
                }
            }
            if (G) return {
                tool_use_id: X,
                type: "tool_result",
                content: G,
                is_error: A
            };
            let I = Q;
            if (Q) I = Q.replace(/^(\s*\n)+/, ""), I = I.trimEnd();
            let W = B.trim();
            if (A) {
                if (B) W += CbA;
                W += "<error>Command was aborted before completion</error>"
            }
            let K = Y ? `Command running in background with ID: ${Y}. Output is being written to: ${Dw(Y)}` : "";
            return {
                tool_use_id: X,
                type: "tool_result",
                content: [I, W, K].filter(Boolean).join(`
`),
                is_error: A
            }
        },
        async call(A, Q, B, G, Z) {
            let {
                abortController: Y,
                readFileState: J,
                getAppState: X,
                setAppState: I,
                setToolJSX: W,
                messages: K
            } = Q, V = new rZA, H = new rZA, D, F = 0, E = !1, z, L = !!Q.agentId;
            try {
                let wA = c97({
                        input: A,
                        abortController: Y,
                        setAppState: I,
                        setToolJSX: W,
                        preventCwdChanges: L
                    }),
                    zA;
                do
                    if (zA = await wA.next(), !zA.done && Z) {
                        let _A = zA.value;
                        Z({
                            toolUseID: `bash-progress-${F++}`,
                            data: {
                                type: "bash_progress",
                                output: _A.output,
                                fullOutput: _A.fullOutput,
                                elapsedTimeSeconds: _A.elapsedTimeSeconds,
                                totalLines: _A.totalLines
                            }
                        })
                    } while (!zA.done);
                if (z = zA.value, u97(A.command, z.code), V.append((z.stdout || "").trimEnd() + CbA), D = E89(A.command, z.code, z.stdout || "", z.stderr || ""), z.stderr && z.stderr.includes(".git/index.lock': File exists")) n("tengu_git_index_lock_error", {});
                if (D.isError) {
                    if (H.append(z.stderr.trimEnd() + CbA), z.code !== 0) H.append(`Exit code ${z.code}`)
                } else if (p9A(A.command) !== null) H.append(z.stderr.trimEnd() + CbA);
                else V.append(z.stderr.trimEnd() + CbA);
                if (!L) {
                    let _A = await X();
                    if (aK1(_A.toolPermissionContext)) {
                        let YA = H.toString();
                        H.clear(), H.append(nK1(YA))
                    }
                }
                let SA = _B.annotateStderrWithSandboxFailures(A.command, z.stderr || "");
                if (D.isError) throw new ux(z.stdout, SA, z.code, z.interrupted);
                E = z.interrupted
            } finally {
                if (W) W(null)
            }
            let N = V.toString(),
                M = H.toString();
            {
                let wA = r9();
                Q89(A.command, N, wA.signal, Q.options.isNonInteractiveSession).then(async (zA) => {
                    for (let SA of zA) {
                        let _A = S97(SA) ? SA : x97(t1(), SA);
                        try {
                            if (!(await W3.validateInput({
                                    file_path: _A
                                }, Q)).result) {
                                J.delete(_A);
                                continue
                            }
                            await W3.call({
                                file_path: _A
                            }, Q)
                        } catch (YA) {
                            J.delete(_A), t(YA)
                        }
                    }
                    n("tengu_bash_tool_haiku_file_paths_read", {
                        filePathsExtracted: zA.length,
                        readFileStateSize: J.size,
                        readFileStateValuesCharLength: vk(J).reduce((SA, _A) => {
                            let YA = J.get(_A);
                            return SA + (YA?.content.length || 0)
                        }, 0)
                    })
                }).catch((zA) => {
                    if (zA instanceof Error && zA.message.includes("Request was aborted")) return;
                    t(zA)
                })
            }
            let R = await p97(N, M, A.command, Y, K || []),
                j = R?.shouldSummarize === !0,
                P = R?.modelReason,
                b = A.command.split(" ")[0];
            n("tengu_bash_tool_command_executed", {
                command_type: b,
                stdout_length: N.length,
                stderr_length: M.length,
                exit_code: z.code,
                interrupted: E,
                summarization_attempted: R !== null,
                summarization_succeeded: j,
                summarization_duration_ms: R?.queryDurationMs,
                summarization_reason: !j && R ? R.reason : void 0,
                model_summarization_reason: P,
                summary_length: R?.shouldSummarize && R.summary ? R.summary.length : void 0
            });
            let S = _12(A.command);
            if (S) n("tengu_code_indexing_tool_used", {
                tool: S,
                source: "cli",
                success: z.code === 0
            });
            let {
                truncatedContent: u,
                isImage: g
            } = ig(zbA(N)), {
                truncatedContent: s
            } = ig(zbA(M)), c = void 0, v = u, d = void 0, e = p9A(A.command);
            if (e !== null) {
                let wA = await l97(N, A.command, e);
                if (wA !== null) v = wA.stdout, d = wA.structuredContent, c = wA.rawOutputPath
            }
            let QA = v;
            if (g) {
                let wA = v.trim().match(/^data:([^;]+);base64,(.+)$/);
                if (wA && wA[1] && wA[2]) {
                    let zA = wA[1],
                        SA = wA[2],
                        _A = Buffer.from(SA, "base64"),
                        YA = await Y0A(_A, void 0, zA);
                    QA = `data:${YA.mediaType};base64,${YA.base64}`
                }
            }
            return {
                data: {
                    stdout: QA,
                    stderr: s,
                    summary: j ? R?.summary : void 0,
                    rawOutputPath: j ? R?.rawOutputPath : c,
                    interrupted: E,
                    isImage: g,
                    returnCodeInterpretation: D?.message,
                    backgroundTaskId: z.backgroundTaskId,
                    structuredContent: d,
                    dangerouslyDisableSandbox: "dangerouslyDisableSandbox" in A ? A.dangerouslyDisableSandbox : void 0
                }
            }
        },
        renderToolUseErrorMessage: l99
    }
});

