function gA7(A, Q) {
    if (A.type === "assistant") {
        let B = A.message.content[0];
        return B?.type === "tool_use" && $K1(B.name, B.input, Q)
    }
    if (A.type === "grouped_tool_use") {
        let B = A.messages[0]?.message.content[0];
        return B?.type === "tool_use" && $K1(A.toolName, B.input, Q)
    }
    return !1
}

