function xkA(A) {
    switch (A.type) {
        case "attachment":
            if (iDA(A)) return A.attachment.toolUseID;
            return null;
        case "assistant":
            if (A.message.content[0]?.type !== "tool_use") return null;
            return A.message.content[0].id;
        case "user":
            if (A.sourceToolUseID) return A.sourceToolUseID;
            if (A.message.content[0]?.type !== "tool_result") return null;
            return A.message.content[0].tool_use_id;
        case "progress":
            return A.toolUseID;
        case "system":
            return A.subtype === "informational" ? A.toolUseID ?? null : null
    }
}

