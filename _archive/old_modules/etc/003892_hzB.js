function hzB(A) {
    let {
        hasThinking: Q = !1
    } = A ?? {}, B = pG("preserve_thinking", "enabled", !1);
    if (!B) return;
    let G = F0(process.env.USE_API_CLEAR_TOOL_RESULTS),
        Z = F0(process.env.USE_API_CLEAR_TOOL_USES);
    if (!G && !Z && !B) return;
    let Y = [];
    if (G) {
        let J = process.env.API_MAX_INPUT_TOKENS ? parseInt(process.env.API_MAX_INPUT_TOKENS) : bzB,
            X = process.env.API_TARGET_INPUT_TOKENS ? parseInt(process.env.API_TARGET_INPUT_TOKENS) : fzB,
            I = {
                type: "clear_tool_uses_20250919",
                trigger: {
                    type: "input_tokens",
                    value: J
                },
                clear_at_least: {
                    type: "input_tokens",
                    value: J - X
                },
                clear_tool_inputs: z63
            };
        Y.push(I)
    }
    if (Z) {
        let J = process.env.API_MAX_INPUT_TOKENS ? parseInt(process.env.API_MAX_INPUT_TOKENS) : bzB,
            X = process.env.API_TARGET_INPUT_TOKENS ? parseInt(process.env.API_TARGET_INPUT_TOKENS) : fzB,
            I = {
                type: "clear_tool_uses_20250919",
                trigger: {
                    type: "input_tokens",
                    value: J
                },
                clear_at_least: {
                    type: "input_tokens",
                    value: J - X
                },
                exclude_tools: C63
            };
        Y.push(I)
    }
    if (B && Q) {
        let J = {
            type: "clear_thinking_20251015",
            keep: "all"
        };
        Y.push(J)
    }
    return Y.length > 0 ? {
        edits: Y
    } : void 0
}
