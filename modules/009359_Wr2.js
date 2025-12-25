function Wr2(A) {
    if (A.type === "assistant") {
        let Q = A.message.content[0];
        if (Q?.type === "tool_use") return [Q.id]
    }
    if (A.type === "grouped_tool_use") return A.messages.map((Q) => {
        let B = Q.message.content[0];
        return B.type === "tool_use" ? B.id : ""
    }).filter(Boolean);
    return []
}

