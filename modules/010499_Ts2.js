function Ts2(A) {
    let Q = fK1(A);
    return new Set(A.filter((B) => B.type === "assistant" && Array.isArray(B.message.content) && B.message.content[0]?.type === "tool_use" && (B.message.content[0]?.id in Q) && Q[B.message.content[0]?.id] === !0).map((B) => B.message.content[0].id))
}

