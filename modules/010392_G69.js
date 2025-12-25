var G69 = O(() => {
    o2();
    Q69();
    Gn();
    L27 = m.strictObject({
        subject: m.string().describe("A brief title for the task"),
        description: m.string().describe("A detailed description of what needs to be done")
    }), O27 = m.object({
        task: m.object({
            id: m.string(),
            subject: m.string()
        })
    }), B69 = {
        name: dV1,
        async description() {
            return a49
        },
        async prompt() {
            return o49
        },
        inputSchema: L27,
        outputSchema: O27,
        userFacingName() {
            return "TaskCreate"
        },
        isEnabled() {
            return sU()
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !1
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: r49,
        renderToolUseProgressMessage: s49,
        renderToolUseRejectedMessage: t49,
        renderToolUseErrorMessage: e49,
        renderToolResultMessage: A69,
        async call({
            subject: A,
            description: Q
        }) {
            return {
                data: {
                    task: {
                        id: ECB(wT(), {
                            subject: A,
                            description: Q,
                            status: "open",
                            owner: void 0,
                            references: [],
                            blocks: [],
                            blockedBy: [],
                            comments: []
                        }),
                        subject: A
                    }
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            let {
                task: B
            } = A;
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: `Task #${B.id} created successfully: ${B.subject}`
            }
        }
    }
});
