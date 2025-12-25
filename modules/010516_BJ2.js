function BJ2(A) {
    let Q = GX(A),
        B = Oq0(Q);
    return Q.filter((Z, Y) => {
        if (Z.type === "assistant" && Z.message.content[0]?.type === "tool_use" && B.has(Z.message.content[0].id)) return !1;
        return !0
    })
}

