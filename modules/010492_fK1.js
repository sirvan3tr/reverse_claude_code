function fK1(A) {
    return Object.fromEntries(A.flatMap((Q) => Q.type === "user" && Q.message.content[0]?.type === "tool_result" ? [
        [Q.message.content[0].tool_use_id, Q.message.content[0].is_error ?? !1]
    ] : []))
}

