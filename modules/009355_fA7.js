function fA7(A, Q) {
    if (A.type === "assistant") {
        let B = A.message.content[0];
        if (B?.type === "tool_use" && !$K1(B.name, B.input, Q)) return !0
    }
    if (A.type === "grouped_tool_use") {
        let B = A.messages[0]?.message.content[0];
        if (B?.type === "tool_use" && !$K1(A.toolName, B.input, Q)) return !0
    }
    return !1
}

