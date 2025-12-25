async function* rg5(A, Q, B, G) {
    let Z = G;
    for (let Y of A) {
        G.setInProgressToolUseIDs((J) => new Set([...J, Y.id]));
        for await (let J of CX1(Y, Q.find((X) => X.message.content.some((I) => I.type === "tool_use" && I.id === Y.id)), B, Z)) {
            if (J.contextModifier) Z = J.contextModifier.modifyContext(Z);
            yield {
                message: J.message,
                newContext: Z
            }
        }
        zv2(G, Y.id)
    }
}
