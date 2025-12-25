async function* sg5(A, Q, B, G) {
    yield* xHA(A.map(async function*(Z) {
        G.setInProgressToolUseIDs((Y) => new Set([...Y, Z.id])), yield* CX1(Z, Q.find((Y) => Y.message.content.some((J) => J.type === "tool_use" && J.id === Z.id)), B, G), zv2(G, Z.id)
    }), ig5())
}

