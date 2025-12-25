function uA7(A, Q) {
    if (A.type === "user") {
        let B = A.message.content.filter((G) => G.type === "tool_result");
        return B.length > 0 && B.every((G) => Q.has(G.tool_use_id))
    }
    return !1
}

