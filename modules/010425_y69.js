var y69 = O(() => {
    o2();
    M69();
    S69();
    Gn();
    P27 = m.strictObject({}), S27 = m.object({
        tasks: m.array(m.object({
            id: m.string(),
            subject: m.string(),
            status: m.enum(["open", "resolved"]),
            owner: m.string().optional(),
            blockedBy: m.array(m.string())
        }))
    }), x69 = {
        name: lV1,
        async description() {
            return L69
        },
        async prompt() {
            return O69
        },
        inputSchema: P27,
        outputSchema: S27,
        userFacingName() {
            return "TaskList"
        },
        isEnabled() {
            return sU()
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: R69,
        renderToolUseProgressMessage: _69,
        renderToolUseRejectedMessage: j69,
        renderToolUseErrorMessage: T69,
        renderToolResultMessage: P69,
        async call() {
            let A = wT(),
                Q = E11(A),
                B = new Set(Q.filter((Z) => Z.status === "resolved").map((Z) => Z.id));
            return {
                data: {
                    tasks: Q.map((Z) => ({
                        id: Z.id,
                        subject: Z.subject,
                        status: Z.status,
                        owner: Z.owner,
                        blockedBy: Z.blockedBy.filter((Y) => !B.has(Y))
                    }))
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            let {
                tasks: B
            } = A;
            if (B.length === 0) return {
                tool_use_id: Q,
                type: "tool_result",
                content: "No tasks found"
            };
            let G = B.map((Z) => {
                let Y = Z.owner ? ` (${Z.owner})` : "",
                    J = Z.blockedBy.length > 0 ? ` [blocked by ${Z.blockedBy.map((X)=>`#${X}`).join(", ")}]` : "";
                return `#${Z.id} [${Z.status}] ${Z.subject}${Y}${J}`
            });
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: G.join(`
`)
            }
        }
    }
});
