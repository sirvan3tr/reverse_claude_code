var kC0 = O(() => {
    o2();
    hH();
    o0();
    Fd2();
    wd2();
    qa5 = m.strictObject({}), Na5 = m.object({
        message: m.string().describe("Confirmation that plan mode was entered")
    }), vvA = {
        name: tI1,
        async description() {
            return "Requests permission to enter plan mode for complex tasks requiring exploration and design"
        },
        async prompt() {
            return Dd2
        },
        inputSchema: qa5,
        outputSchema: Na5,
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
            return !0
        },
        async checkPermissions(A) {
            return {
                behavior: "ask",
                message: "Enter plan mode?",
                updatedInput: A
            }
        },
        renderToolUseMessage: Ed2,
        renderToolUseProgressMessage: zd2,
        renderToolResultMessage: Cd2,
        renderToolUseRejectedMessage: $d2,
        renderToolUseErrorMessage: Ud2,
        async call(A, Q) {
            if (Q.agentId) throw Error("EnterPlanMode tool cannot be used in agent contexts");
            let B = await Q.getAppState();
            return rp(B.toolPermissionContext.mode, "plan"), Q.setAppState((G) => ({
                ...G,
                toolPermissionContext: WW(G.toolPermissionContext, {
                    type: "setMode",
                    mode: "plan",
                    destination: "session"
                })
            })), {
                data: {
                    message: "Entered plan mode. You should now focus on exploring the codebase and designing an implementation approach."
                }
            }
        },
        mapToolResultToToolResultBlockParam({
            message: A
        }, Q) {
            return {
                type: "tool_result",
                content: `${A}

In plan mode, you should:
1. Thoroughly explore the codebase to understand existing patterns
2. Identify similar features and architectural approaches
3. Consider multiple approaches and their trade-offs
4. Use AskUserQuestion if you need to clarify the approach
5. Design a concrete implementation strategy
6. When ready, use ExitPlanMode to present your plan for approval

Remember: DO NOT write or edit any files yet. This is a read-only exploration and planning phase.`,
                tool_use_id: Q
            }
        }
    }
});

