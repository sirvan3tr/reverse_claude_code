function ZK9(A) {
    let Q = A.trim();
    if (!Q.startsWith("{")) return k("Hook output does not start with {, treating as plain text"), {
        plainText: A
    };
    try {
        let B = JSON.parse(Q),
            G = HD1.safeParse(B);
        if (G.success) return k("Successfully parsed and validated hook JSON output"), {
            json: G.data
        };
        else {
            let Y = `Hook JSON output validation failed:
${G.error.errors.map((J)=>`  - ${J.path.join(".")}: ${J.message}`).join(`
`)}

Expected schema:
${JSON.stringify({continue:"boolean (optional)",suppressOutput:"boolean (optional)",stopReason:"string (optional)",decision:'"approve" | "block" (optional)',reason:"string (optional)",systemMessage:"string (optional)",permissionDecision:'"allow" | "deny" | "ask" (optional)',hookSpecificOutput:{"for PreToolUse":{hookEventName:'"PreToolUse"',permissionDecision:'"allow" | "deny" | "ask" (optional)',permissionDecisionReason:"string (optional)",updatedInput:"object (optional) - Modified tool input to use"},"for UserPromptSubmit":{hookEventName:'"UserPromptSubmit"',additionalContext:"string (required)"},"for PostToolUse":{hookEventName:'"PostToolUse"',additionalContext:"string (optional)"}}},null,2)}. The hook's stdout was: ${JSON.stringify(B,null,2)}`;
            return k(Y), {
                plainText: A,
                validationError: Y
            }
        }
    } catch (B) {
        return k(`Failed to parse hook output as JSON: ${B}`), {
            plainText: A
        }
    }
}

