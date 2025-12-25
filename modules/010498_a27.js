function a27(A) {
    return new Set(A.filter((Q) => Q.type === "assistant" && Array.isArray(Q.message.content) && Q.message.content[0]?.type === "tool_use").map((Q) => Q.message.content[0].id))
}

