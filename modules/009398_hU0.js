function hU0(A) {
    if (A.type === "assistant" && A.message.content[0]?.type === "tool_use") {
        let Q = A.message.content[0];
        return {
            messageId: A.message.id,
            toolUseId: Q.id,
            toolName: Q.name
        }
    }
    return null
}

