function s69(A) {
    return A.type === "assistant" && A.message.content.some((Q) => Q.type === "tool_use")
}

