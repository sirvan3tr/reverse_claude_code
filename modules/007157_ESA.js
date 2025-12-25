var ESA = O(() => {
    bA();
    DSA();
    FY();
    YK();
    WL();
    xo();
    Fw();
    um = l(JA(), 1);
    XG1 = {
        name: "LocalAgentTask",
        type: "local_agent",
        async spawn(A, Q) {
            let {
                prompt: B,
                description: G,
                agentType: Z,
                model: Y,
                selectedAgent: J,
                agentId: X
            } = A, {
                setAppState: I
            } = Q, W = X ?? JG1("local_agent");
            bu(W);
            let K = r9(),
                V = {
                    ...fm(W, "local_agent", G),
                    type: "local_agent",
                    status: "running",
                    agentId: W,
                    prompt: B,
                    selectedAgent: J,
                    agentType: Z,
                    model: Y,
                    abortController: K,
                    retrieved: !1,
                    lastReportedToolCount: 0,
                    lastReportedTokenCount: 0
                },
                H = B3(async () => {
                    lKA(W, I)
                });
            return V.unregisterCleanup = H, gm(V, I), {
                taskId: W,
                cleanup: () => {
                    H(), K.abort()
                }
            }
        },
        async kill(A, Q) {
            lKA(A, Q.setAppState)
        },
        renderStatus(A) {
            let Q = A,
                B = Q.status,
                G = Q.description,
                Z = Q.progress,
                Y = B === "running" ? "warning" : B === "completed" ? "success" : B === "failed" ? "error" : "inactive",
                J = Z ? ` (${Z.toolUseCount} tools, ${Z.tokenCount} tokens)` : "";
            return um.createElement(T, null, um.createElement(C, {
                color: Y
            }, "[", B, "] ", G, J))
        },
        renderOutput(A) {
            return um.createElement(T, null, um.createElement(C, null, A))
        },
        getProgressMessage(A) {
            let Q = A,
                B = Q.progress;
            if (!B) return null;
            let G = B.toolUseCount - Q.lastReportedToolCount,
                Z = B.tokenCount - Q.lastReportedTokenCount;
            if (G === 0 && Z === 0) return null;
            let Y = [];
            if (G > 0) Y.push(`${G} new tool${G>1?"s":""} used`);
            if (Z > 0) Y.push(`${Z} new tokens`);
            return `Agent ${A.id} progress: ${Y.join(", ")}. Read ${A.outputFile} to see full output.`
        }
    }
});
