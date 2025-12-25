var ar = O(() => {
    o2();
    Jd2 = l(Yd2(), 1), Wa5 = m.object({}).passthrough(), Ka5 = m.string().describe("Structured output tool result");
    PC0 = {
        isMcp: !1,
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        isDestructive() {
            return !1
        },
        isOpenWorld() {
            return !1
        },
        name: xz,
        async description() {
            return "Return structured output in the requested format"
        },
        async prompt() {
            return "Use this tool to return your final response in the requested structured format. You MUST call this tool exactly once at the end of your response to provide the structured output."
        },
        inputSchema: Wa5,
        outputSchema: Ka5,
        async call(A) {
            return {
                data: "Structured output provided successfully",
                structured_output: A
            }
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage(A) {
            let Q = Object.keys(A);
            if (Q.length === 0) return null;
            if (Q.length <= 3) return Q.map((B) => `${B}: ${JSON.stringify(A[B])}`).join(", ");
            return `${Q.length} fields: ${Q.slice(0,3).join(", ")}…`
        },
        userFacingName: () => xz,
        renderToolUseRejectedMessage() {
            return "Structured output rejected"
        },
        renderToolUseErrorMessage() {
            return "Structured output error"
        },
        renderToolUseProgressMessage() {
            return null
        },
        renderToolResultMessage(A) {
            return A
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: A
            }
        }
    }
});

