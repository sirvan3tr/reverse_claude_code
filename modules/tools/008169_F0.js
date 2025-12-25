class _F0 {
    toolDefinitions;
    canUseTool;
    tools = [];
    toolUseContext;
    hasErrored = !1;
    progressAvailableResolve;
    constructor(A, Q, B) {
        this.toolDefinitions = A;
        this.canUseTool = Q;
        this.toolUseContext = B
    }
    addTool(A, Q) {
        let B = this.toolDefinitions.find((Y) => Y.name === A.name);
        if (!B) {
            this.tools.push({
                id: A.id,
                block: A,
                assistantMessage: Q,
                status: "completed",
                isConcurrencySafe: !0,
                pendingProgress: [],
                results: [f0({
                    content: [{
                        type: "tool_result",
                        content: `<tool_use_error>Error: No such tool available: ${A.name}</tool_use_error>`,
                        is_error: !0,
                        tool_use_id: A.id
                    }],
                    toolUseResult: `Error: No such tool available: ${A.name}`
                })]
            });
            return
        }
        let G = B.inputSchema.safeParse(A.input),
            Z = G?.success ? B.isConcurrencySafe(G.data) : !1;
        this.tools.push({
            id: A.id,
            block: A,
            assistantMessage: Q,
            status: "queued",
            isConcurrencySafe: Z,
            pendingProgress: []
        }), this.processQueue()
    }
    canExecuteTool(A) {
        let Q = this.tools.filter((B) => B.status === "executing");
        return Q.length === 0 || A && Q.every((B) => B.isConcurrencySafe)
    }
    async processQueue() {
        for (let A of this.tools) {
            if (A.status !== "queued") continue;
            if (this.canExecuteTool(A.isConcurrencySafe)) await this.executeTool(A);
            else if (!A.isConcurrencySafe) break
        }
    }
    createSyntheticErrorMessage(A, Q) {
        if (Q === "user_interrupted") return f0({
            content: [{
                type: "tool_result",
                content: b9A,
                is_error: !0,
                tool_use_id: A
            }],
            toolUseResult: "User rejected tool use"
        });
        return f0({
            content: [{
                type: "tool_result",
                content: "<tool_use_error>Sibling tool call errored</tool_use_error>",
                is_error: !0,
                tool_use_id: A
            }],
            toolUseResult: "Sibling tool call errored"
        })
    }
    getAbortReason() {
        if (this.hasErrored) return "sibling_error";
        if (this.toolUseContext.abortController.signal.aborted) return "user_interrupted";
        return null
    }
    async executeTool(A) {
        A.status = "executing", this.toolUseContext.setInProgressToolUseIDs((Y) => new Set([...Y, A.id]));
        let Q = [],
            B = [],
            Z = (async () => {
                let Y = this.getAbortReason();
                if (Y) {
                    Q.push(this.createSyntheticErrorMessage(A.id, Y)), A.results = Q, A.contextModifiers = B, A.status = "completed";
                    return
                }
                let J = CX1(A.block, A.assistantMessage, this.canUseTool, this.toolUseContext),
                    X = !1;
                for await (let I of J) {
                    let W = this.getAbortReason();
                    if (W && !X) {
                        Q.push(this.createSyntheticErrorMessage(A.id, W));
                        break
                    }
                    if (I.message.type === "user" && Array.isArray(I.message.message.content) && I.message.message.content.some((V) => V.type === "tool_result" && V.is_error === !0)) this.hasErrored = !0, X = !0;
                    if (I.message)
                        if (I.message.type === "progress") {
                            if (A.pendingProgress.push(I.message), this.progressAvailableResolve) this.progressAvailableResolve(), this.progressAvailableResolve = void 0
                        } else Q.push(I.message);
                    if (I.contextModifier) B.push(I.contextModifier.modifyContext)
                }
                if (A.results = Q, A.contextModifiers = B, A.status = "completed", !A.isConcurrencySafe && B.length > 0)
                    for (let I of B) this.toolUseContext = I(this.toolUseContext)
            })();
        A.promise = Z, Z.finally(() => {
            this.processQueue()
        })
    }* getCompletedResults() {
        for (let A of this.tools) {
            while (A.pendingProgress.length > 0) yield {
                message: A.pendingProgress.shift()
            };
            if (A.status === "yielded") continue;
            if (A.status === "completed" && A.results) {
                A.status = "yielded";
                for (let Q of A.results) yield {
                    message: Q
                };
                jg5(this.toolUseContext, A.id)
            } else if (A.status === "executing" && !A.isConcurrencySafe) break
        }
    }
    hasPendingProgress() {
        return this.tools.some((A) => A.pendingProgress.length > 0)
    }
    async * getRemainingResults() {
        while (this.hasUnfinishedTools()) {
            await this.processQueue();
            for (let A of this.getCompletedResults()) yield A;
            if (this.hasExecutingTools() && !this.hasCompletedResults() && !this.hasPendingProgress()) {
                let A = this.tools.filter((B) => B.status === "executing" && B.promise).map((B) => B.promise),
                    Q = new Promise((B) => {
                        this.progressAvailableResolve = B
                    });
                if (A.length > 0) await Promise.race([...A, Q])
            }
        }
        for (let A of this.getCompletedResults()) yield A
    }
    hasCompletedResults() {
        return this.tools.some((A) => A.status === "completed")
    }
    hasExecutingTools() {
        return this.tools.some((A) => A.status === "executing")
    }
    hasUnfinishedTools() {
        return this.tools.some((A) => A.status !== "yielded")
    }
    getUpdatedContext() {
        return this.toolUseContext
    }
}

