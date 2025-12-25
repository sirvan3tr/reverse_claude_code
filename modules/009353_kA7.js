function kA7(A, Q) {
    if (A.type === "assistant") {
        let B = A.message.content[0],
            G = CkA(B, Q);
        if (G && B?.type === "tool_use") return {
            name: B.name,
            input: B.input,
            ...G
        }
    }
    if (A.type === "grouped_tool_use") {
        let B = A.messages[0]?.message.content[0],
            G = CkA(B ? {
                type: "tool_use",
                name: A.toolName,
                input: B.input
            } : void 0, Q);
        if (G && B?.type === "tool_use") return {
            name: A.toolName,
            input: B.input,
            ...G
        }
    }
    return null
}

