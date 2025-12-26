var P0A = O(() => {
    o2();
    GCB();
    an1();
    o0();
    Gn();
    d63 = m.strictObject({
        todos: zJA.describe("The updated todo list")
    }), p63 = m.object({
        oldTodos: zJA.describe("The todo list before the update"),
        newTodos: zJA.describe("The todo list after the update")
    }), MX = {
        name: D11,
        strict: !0,
        input_examples: [{
            todos: [{
                content: "Implement user authentication",
                status: "in_progress",
                activeForm: "Implementing user authentication"
            }, {
                content: "Write unit tests",
                status: "pending",
                activeForm: "Writing unit tests"
            }]
        }],
        async description() {
            return BCB
        },
        async prompt() {
            if (sU()) return m63 + nn1;
            return nn1
        },
        inputSchema: d63,
        outputSchema: p63,
        userFacingName() {
            return ""
        },
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !1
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
        renderToolUseMessage: ZCB,
        renderToolUseProgressMessage: YCB,
        renderToolUseRejectedMessage: JCB,
        renderToolUseErrorMessage: XCB,
        renderToolResultMessage: ICB,
        async call({
            todos: A
        }, Q) {
            let B = await Q.getAppState(),
                G = Q.agentId ?? h0(),
                Z = B.todos[G] ?? [],
                Y = A.every((J) => J.status === "completed") ? [] : A;
            return Q.setAppState((J) => ({
                ...J,
                todos: {
                    ...J.todos,
                    [G]: Y
                }
            })), {
                data: {
                    oldTodos: Z,
                    newTodos: A
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: "Todos have been modified successfully. Ensure that you continue to use the todo list to track your progress. Please proceed with the current tasks if applicable"
            }
        }
    }
});

