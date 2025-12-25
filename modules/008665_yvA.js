var yvA = O(() => {
    o2();
    lg2();
    Qu2();
    sC();
    e9A();
    Wd2();
    o0();
    Va5 = m.strictObject({
        ...{}
    }).passthrough(), Ha5 = m.object({
        plan: m.string().nullable().describe("The plan that was presented to the user"),
        isAgent: m.boolean(),
        filePath: m.string().optional().describe("The file path where the plan was saved"),
        ...{}
    }), TL = {
        name: DyA,
        async description() {
            return "Prompts the user to exit plan mode and start coding"
        },
        async prompt() {
            return cg2
        },
        inputSchema: Va5,
        outputSchema: Ha5,
        userFacingName() {
            return ""
        },
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !1
        },
        requiresUserInteraction() {
            return !0
        },
        async checkPermissions(A) {
            return {
                behavior: "ask",
                message: "Exit plan mode?",
                updatedInput: A
            }
        },
        renderToolUseMessage: rg2,
        renderToolUseProgressMessage: sg2,
        renderToolResultMessage: tg2,
        renderToolUseRejectedMessage: eg2,
        renderToolUseErrorMessage: Au2,
        async call(A, Q) {
            let B = !!Q.agentId,
                G = rC(Q.agentId),
                Z = Jz(Q.agentId),
                Y = void 0,
                J = void 0;
            return {
                data: {
                    plan: Z,
                    isAgent: B,
                    filePath: G,
                    ...{}
                }
            }
        },
        mapToolResultToToolResultBlockParam({
            isAgent: A,
            plan: Q,
            filePath: B,
            awaitingLeaderApproval: G,
            requestId: Z,
            ...Y
        }, J) {
            if (G) return {
                type: "tool_result",
                content: `Your plan has been submitted to the team lead for approval.

Plan file: ${B}

**What happens next:**
1. Wait for the team lead to review your plan
2. You will receive a message in your inbox with approval/rejection
3. If approved, you can proceed with implementation
4. If rejected, refine your plan based on the feedback

**Important:** Do NOT proceed until you receive approval. Check your inbox for response.

Request ID: ${Z}`,
                tool_use_id: J
            };
            if (A) return {
                type: "tool_result",
                content: 'User has approved the plan. There is nothing else needed from you now. Please respond with "ok"',
                tool_use_id: J
            };
            if (!Q || Q.trim() === "") return {
                type: "tool_result",
                content: "User has approved exiting plan mode. You can now proceed.",
                tool_use_id: J
            };
            return {
                type: "tool_result",
                content: `User has approved your plan. You can now start coding. Start with updating your todo list if applicable

Your plan has been saved to: ${B}
You can refer back to it if needed during implementation.

## Approved Plan:
${Q}`,
                tool_use_id: J
            }
        }
    }
});
