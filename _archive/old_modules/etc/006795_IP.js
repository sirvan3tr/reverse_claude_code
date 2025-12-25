var IP = O(() => {
    e2();
    kNA();
    aeB();
    reB();
    EA2();
    CA2();
    nH();
    Pe0();
    c1();
    dE();
    N0();
    PX();
    o0();
    V2();
    cY();
    YK();
    h81();
    m81();
    J50();
    Im();
    AB();
    wI();
    j50();
    T12();
    DZA();
    Bi();
    FY();
    J0A();
    f12();
    G31();
    Z31();
    z31();
    STA();
    mR();
    O82();
    UTA();
    BD();
    _k();
    R82();
    C85 = new Set(["image/jpeg", "image/png", "image/gif", "image/webp"]);
    U85 = ["mcp__ide__executeCode", "mcp__ide__getDiagnostics"];
    Nm = W0(async (A, Q, B) => {
        let G = Date.now();
        try {
            let Z, Y = kBA();
            if (Q.type === "sse") {
                let M = new cBA(A, Q),
                    R = await c51(A, Q),
                    j = {
                        authProvider: M,
                        requestInit: {
                            headers: {
                                "User-Agent": K1A(),
                                ...R
                            },
                            signal: AbortSignal.timeout(60000)
                        }
                    };
                if (Object.keys(R).length > 0) j.eventSourceInit = {
                    fetch: async (P, b) => {
                        let S = {},
                            u = await M.tokens();
                        if (u) S.Authorization = `Bearer ${u.access_token}`;
                        let g = FZA();
                        return fetch(P, {
                            ...b,
                            ...g,
                            headers: {
                                "User-Agent": K1A(),
                                ...S,
                                ...b?.headers,
                                ...R,
                                Accept: "text/event-stream"
                            }
                        })
                    }
                };
                Z = new T81(new URL(Q.url), j), QQ(A, "SSE transport initialized, awaiting connection")
            } else if (Q.type === "sse-ide") {
                QQ(A, `Setting up SSE-IDE transport to ${Q.url}`);
                let M = FZA(),
                    R = M.dispatcher ? {
                        eventSourceInit: {
                            fetch: async (j, P) => {
                                return fetch(j, {
                                    ...P,
                                    ...M,
                                    headers: {
                                        "User-Agent": K1A(),
                                        ...P?.headers
                                    }
                                })
                            }
                        }
                    } : {};
                Z = new T81(new URL(Q.url), Object.keys(R).length > 0 ? R : void 0)
            } else if (Q.type === "ws-ide") {
                let M = zg1(),
                    R = {
                        headers: {
                            "User-Agent": K1A(),
                            ...Q.authToken && {
                                "X-Claude-Code-Ide-Authorization": Q.authToken
                            }
                        },
                        agent: HqA(Q.url),
                        ...M || {}
                    },
                    j = new vNA.default(Q.url, ["mcp"], Object.keys(R).length > 0 ? R : void 0);
                Z = new Q31(j)
            } else if (Q.type === "ws") {
                QQ(A, `Initializing WebSocket transport to ${Q.url}`);
                let M = await c51(A, Q),
                    R = zg1(),
                    j = {
                        headers: {
                            "User-Agent": K1A(),
                            ...Y && {
                                Authorization: `Bearer ${Y}`
                            },
                            ...M
                        },
                        agent: HqA(Q.url),
                        ...R || {}
                    };
                QQ(A, `WebSocket transport options: ${JSON.stringify({url:Q.url,headers:j.headers,hasSessionAuth:!!Y})}`);
                let P = new vNA.default(Q.url, ["mcp"], Object.keys(j).length > 0 ? j : void 0);
                Z = new Q31(P)
            } else if (Q.type === "http") {
                QQ(A, `Initializing HTTP transport to ${Q.url}`), QQ(A, `Node version: ${process.version}, Platform: ${process.platform}`), QQ(A, `Environment: ${JSON.stringify({NODE_OPTIONS:process.env.NODE_OPTIONS||"not set",UV_THREADPOOL_SIZE:process.env.UV_THREADPOOL_SIZE||"default",HTTP_PROXY:process.env.HTTP_PROXY||"not set",HTTPS_PROXY:process.env.HTTPS_PROXY||"not set",NO_PROXY:process.env.NO_PROXY||"not set"})}`);
                let M = new cBA(A, Q),
                    R = await c51(A, Q),
                    j = FZA();
                QQ(A, `Proxy options: ${j.dispatcher?"custom dispatcher":"default"}`);
                let P = {
                    authProvider: M,
                    requestInit: {
                        ...j,
                        headers: {
                            "User-Agent": K1A(),
                            ...Y && {
                                Authorization: `Bearer ${Y}`
                            },
                            ...R
                        },
                        signal: AbortSignal.timeout(60000)
                    }
                };
                QQ(A, `HTTP transport options: ${JSON.stringify({url:Q.url,headers:P.requestInit?.headers,hasAuthProvider:!!M,timeoutMs:60000})}`), Z = new i30(new URL(Q.url), P), QQ(A, "HTTP transport created successfully")
            } else if (Q.type === "sdk") throw Error("SDK servers should be handled in print.ts");
            else if (Q.type === "stdio" || !Q.type) {
                let M = process.env.CLAUDE_CODE_SHELL_PREFIX || Q.command,
                    R = process.env.CLAUDE_CODE_SHELL_PREFIX ? [
                        [Q.command, ...Q.args].join(" ")
                    ] : Q.args;
                Z = new N30({
                    command: M,
                    args: R,
                    env: {
                        ...process.env,
                        ...Q.env
                    },
                    stderr: "pipe"
                })
            } else throw Error(`Unsupported server type: ${Q.type}. claude.ai MCP servers require ENABLE_CLAUDEAI_MCP_SERVERS=true.`);
            let J;
            if (Q.type === "stdio" || !Q.type) {
                let M = Z;
                if (M.stderr) J = (R) => {
                    let j = R.toString().trim();
                    if (j) pY(A, `Server stderr: ${j}`)
                }, M.stderr.on("data", J)
            }
            let X = new I81({
                name: "claude-code",
                version: {
                    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                    PACKAGE_URL: "@anthropic-ai/claude-code",
                    README_URL: "https://code.claude.com/docs/en/overview",
                    VERSION: "2.0.76",
                    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                    BUILD_TIME: "2025-12-22T23:56:12Z"
                }.VERSION ?? "unknown"
            }, {
                capabilities: {
                    roots: {},
                    ...{}
                }
            });
            if (Q.type === "http") QQ(A, "Client created, setting up request handler");
            if (X.setRequestHandler(G60, async () => {
                    return QQ(A, "Received ListRoots request from server"), {
                        roots: [{
                            uri: `file://${nQ()}`
                        }]
                    }
                }), QQ(A, `Starting connection with timeout of ${l51()}ms`), Q.type === "http") {
                QQ(A, `Testing basic HTTP connectivity to ${Q.url}`);
                try {
                    let M = new URL(Q.url);
                    if (QQ(A, `Parsed URL: host=${M.hostname}, port=${M.port||"default"}, protocol=${M.protocol}`), M.hostname === "127.0.0.1" || M.hostname === "localhost") QQ(A, `Using loopback address: ${M.hostname}`)
                } catch (M) {
                    QQ(A, `Failed to parse URL: ${M}`)
                }
            }
            let I = X.connect(Z),
                W = new Promise((M, R) => {
                    let j = setTimeout(() => {
                        let P = Date.now() - G;
                        QQ(A, `Connection timeout triggered after ${P}ms (limit: ${l51()}ms)`), R(Error(`Connection to MCP server "${A}" timed out after ${l51()}ms`))
                    }, l51());
                    I.then(() => {
                        clearTimeout(j)
                    }, (P) => {
                        clearTimeout(j)
                    })
                });
            try {
                await Promise.race([I, W]);
                let M = Date.now() - G;
                QQ(A, `Successfully connected to ${Q.type} server in ${M}ms`)
            } catch (M) {
                let R = Date.now() - G;
                if (Q.type === "sse" && M instanceof Error) {
                    if (QQ(A, `SSE Connection failed after ${R}ms: ${JSON.stringify({url:Q.url,error:M.message,errorType:M.constructor.name,stack:M.stack})}`), pY(A, M), M instanceof _F) return n("tengu_mcp_server_needs_auth", {}), QQ(A, "Authentication required for SSE server"), {
                        name: A,
                        type: "needs-auth",
                        config: Q
                    }
                } else if (Q.type === "http" && M instanceof Error) {
                    let j = M;
                    if (QQ(A, `HTTP Connection failed after ${R}ms: ${M.message} (code: ${j.code||"none"}, errno: ${j.errno||"none"})`), pY(A, M), M instanceof _F) return n("tengu_mcp_server_needs_auth", {}), QQ(A, "Authentication required for HTTP server"), {
                        name: A,
                        type: "needs-auth",
                        config: Q
                    }
                } else if (Q.type === "sse-ide" || Q.type === "ws-ide") n("tengu_mcp_ide_server_connection_failed", {});
                throw M
            }
            let K = X.getServerCapabilities(),
                V = X.getServerVersion(),
                H = X.getInstructions();
            if (QQ(A, `Connection established with capabilities: ${JSON.stringify({hasTools:!!K?.tools,hasPrompts:!!K?.prompts,hasResources:!!K?.resources,serverVersion:V||"unknown"})}`), Q.type === "sse-ide" || Q.type === "ws-ide") {
                n("tengu_mcp_ide_server_connection_succeeded", {
                    serverVersion: V
                });
                try {
                    SA2(X)
                } catch (M) {
                    pY(A, `Failed to send ide_connected notification: ${M}`)
                }
            }
            let D = Date.now(),
                F = !1,
                E = X.onerror,
                z = X.onclose;
            X.onerror = (M) => {
                let R = Date.now() - D;
                F = !0;
                let j = Q.type || "stdio";
                if (QQ(A, `${j.toUpperCase()} connection dropped after ${Math.floor(R/1000)}s uptime`), M.message)
                    if (M.message.includes("ECONNRESET")) QQ(A, "Connection reset - server may have crashed or restarted");
                    else if (M.message.includes("ETIMEDOUT")) QQ(A, "Connection timeout - network issue or server unresponsive");
                else if (M.message.includes("ECONNREFUSED")) QQ(A, "Connection refused - server may be down");
                else if (M.message.includes("EPIPE")) QQ(A, "Broken pipe - server closed connection unexpectedly");
                else if (M.message.includes("EHOSTUNREACH")) QQ(A, "Host unreachable - network connectivity issue");
                else if (M.message.includes("ESRCH")) QQ(A, "Process not found - stdio server process terminated");
                else if (M.message.includes("spawn")) QQ(A, "Failed to spawn process - check command and permissions");
                else QQ(A, `Connection error: ${M.message}`);
                if (E) E(M)
            }, X.onclose = () => {
                let M = Date.now() - D,
                    R = Q.type ?? "unknown";
                if (QQ(A, `${R.toUpperCase()} connection closed after ${Math.floor(M/1000)}s (${F?"with errors":"cleanly"})`), z) z()
            };
            let $ = async () => {
                if (J && (Q.type === "stdio" || !Q.type)) Z.stderr?.off("data", J);
                if (Q.type === "stdio") try {
                    let R = Z.pid;
                    if (R) {
                        QQ(A, "Sending SIGINT to MCP server process");
                        try {
                            process.kill(R, "SIGINT")
                        } catch (j) {
                            QQ(A, `Error sending SIGINT: ${j}`);
                            return
                        }
                        await new Promise(async (j) => {
                            let P = !1,
                                b = setInterval(() => {
                                    try {
                                        process.kill(R, 0)
                                    } catch {
                                        if (!P) P = !0, clearInterval(b), clearTimeout(S), QQ(A, "MCP server process exited cleanly"), j()
                                    }
                                }, 50),
                                S = setTimeout(() => {
                                    if (!P) P = !0, clearInterval(b), QQ(A, "Cleanup timeout reached, stopping process monitoring"), j()
                                }, 600);
                            try {
                                if (await new Promise((u) => setTimeout(u, 100)), !P) {
                                    try {
                                        process.kill(R, 0), QQ(A, "SIGINT failed, sending SIGTERM to MCP server process");
                                        try {
                                            process.kill(R, "SIGTERM")
                                        } catch (u) {
                                            QQ(A, `Error sending SIGTERM: ${u}`), P = !0, clearInterval(b), clearTimeout(S), j();
                                            return
                                        }
                                    } catch {
                                        P = !0, clearInterval(b), clearTimeout(S), j();
                                        return
                                    }
                                    if (await new Promise((u) => setTimeout(u, 400)), !P) try {
                                        process.kill(R, 0), QQ(A, "SIGTERM failed, sending SIGKILL to MCP server process");
                                        try {
                                            process.kill(R, "SIGKILL")
                                        } catch (u) {
                                            QQ(A, `Error sending SIGKILL: ${u}`)
                                        }
                                    } catch {
                                        P = !0, clearInterval(b), clearTimeout(S), j()
                                    }
                                }
                                if (!P) P = !0, clearInterval(b), clearTimeout(S), j()
                            } catch {
                                if (!P) P = !0, clearInterval(b), clearTimeout(S), j()
                            }
                        })
                    }
                } catch (M) {
                    QQ(A, `Error terminating process: ${M}`)
                }
                try {
                    await X.close()
                } catch (M) {
                    QQ(A, `Error closing client: ${M}`)
                }
            }, L = B3($), N = async () => {
                L?.(), await $()
            };
            return n("tengu_mcp_server_connection_succeeded", {}), {
                name: A,
                client: X,
                type: "connected",
                capabilities: K ?? {},
                serverInfo: V,
                instructions: H,
                config: Q,
                cleanup: N
            }
        } catch (Z) {
            n("tengu_mcp_server_connection_failed", {
                totalServers: B?.totalServers || 1,
                stdioCount: B?.stdioCount || (Q.type === "stdio" ? 1 : 0),
                sseCount: B?.sseCount || (Q.type === "sse" ? 1 : 0),
                httpCount: B?.httpCount || (Q.type === "http" ? 1 : 0),
                sseIdeCount: B?.sseIdeCount || (Q.type === "sse-ide" ? 1 : 0),
                wsIdeCount: B?.wsIdeCount || (Q.type === "ws-ide" ? 1 : 0),
                transportType: Q.type
            });
            let Y = Date.now() - (G || 0);
            return QQ(A, `Connection failed after ${Y}ms: ${Z instanceof Error?Z.message:String(Z)}`), pY(A, `Connection failed: ${Z instanceof Error?Z.message:String(Z)}`), {
                name: A,
                type: "failed",
                config: Q
            }
        }
    }, _82);
    JKA = W0(async (A) => {
        if (A.type !== "connected") return [];
        try {
            if (!A.capabilities?.tools) return [];
            let Q = await A.client.request({
                method: "tools/list"
            }, CjA);
            return Sa(Q.tools).map((G) => ({
                ...b12,
                name: `mcp__${B7(A.name)}__${B7(G.name)}`,
                originalMcpToolName: G.name,
                isMcp: !0,
                async description() {
                    return G.description ?? ""
                },
                async prompt() {
                    return G.description ?? ""
                },
                isConcurrencySafe() {
                    return G.annotations?.readOnlyHint ?? !1
                },
                isReadOnly() {
                    return G.annotations?.readOnlyHint ?? !1
                },
                isDestructive() {
                    return G.annotations?.destructiveHint ?? !1
                },
                isOpenWorld() {
                    return G.annotations?.openWorldHint ?? !1
                },
                inputJSONSchema: G.inputSchema,
                async call(Z, Y, J, X) {
                    let I = O85(X),
                        W = I ? {
                            "claudecode/toolUseId": I
                        } : {};
                    return {
                        data: await x82({
                            client: A,
                            tool: G.name,
                            args: Z,
                            meta: W,
                            signal: Y.abortController.signal
                        })
                    }
                },
                userFacingName() {
                    let Z = G.annotations?.title || G.name;
                    return `${A.name} - ${Z} (MCP)`
                },
                ...GKA(A.name) ? M82(G.name) : {}
            })).filter(w85)
        } catch (Q) {
            return pY(A.name, `Failed to fetch tools: ${Q instanceof Error?Q.message:String(Q)}`), []
        }
    }), T82 = W0(async (A) => {
        if (A.type !== "connected") return [];
        try {
            if (!A.capabilities?.resources) return [];
            let Q = await A.client.request({
                method: "resources/list"
            }, $BA);
            if (!Q.resources) return [];
            return Q.resources.map((B) => ({
                ...B,
                server: A.name
            }))
        } catch (Q) {
            return pY(A.name, `Failed to fetch resources: ${Q instanceof Error?Q.message:String(Q)}`), []
        }
    }), P82 = W0(async (A) => {
        if (A.type !== "connected") return [];
        let Q = A;
        try {
            if (!A.capabilities?.prompts) return [];
            let B = await A.client.request({
                method: "prompts/list"
            }, EjA);
            if (!B.prompts) return [];
            return Sa(B.prompts).map((Z) => {
                let Y = Object.values(Z.arguments ?? {}).map((J) => J.name);
                return {
                    type: "prompt",
                    name: "mcp__" + B7(Q.name) + "__" + Z.name,
                    description: Z.description ?? "",
                    hasUserSpecifiedDescription: !!Z.description,
                    contentLength: 0,
                    isEnabled: () => !0,
                    isHidden: !1,
                    isMcp: !0,
                    progressMessage: "running",
                    userFacingName() {
                        let J = Z.title || Z.name;
                        return `${Q.name}:${J} (MCP)`
                    },
                    argNames: Y,
                    source: "mcp",
                    async getPromptForCommand(J) {
                        let X = J.split(" ");
                        try {
                            let I = await Q.client.getPrompt({
                                name: Z.name,
                                arguments: Te0(Y, X)
                            });
                            return (await Promise.all(I.messages.map((K) => S82(K.content, A.name)))).flat()
                        } catch (I) {
                            throw pY(A.name, `Error running command '${Z.name}': ${I instanceof Error?I.message:String(I)}`), I
                        }
                    }
                }
            })
        } catch (B) {
            return pY(A.name, `Failed to fetch commands: ${B instanceof Error?B.message:String(B)}`), []
        }
    });
    n51 = W0(async (A) => {
        return new Promise((Q) => {
            let B = 0,
                G = 0;
            if (B = Object.keys(A).length, B === 0) {
                Q({
                    clients: [],
                    tools: [],
                    commands: []
                });
                return
            }
            let Z = [],
                Y = [],
                J = [];
            DZ0((X) => {
                if (Z.push(X.client), Y.push(...X.tools), J.push(...X.commands), G++, G >= B) {
                    let I = J.reduce((W, K) => {
                        let V = K.name.length + (K.description ?? "").length + (K.argumentHint ?? "").length;
                        return W + V
                    }, 0);
                    n("tengu_mcp_tools_commands_loaded", {
                        tools_count: Y.length,
                        commands_count: J.length,
                        commands_metadata_length: I
                    }), Q({
                        clients: Z,
                        tools: Y,
                        commands: J
                    })
                }
            }, A).catch((X) => {
                pY("prefetchAllMcpResources", `Failed to get MCP resources: ${X instanceof Error?X.message:String(X)}`), Q({
                    clients: [],
                    tools: [],
                    commands: []
                })
            })
        })
    })
});
