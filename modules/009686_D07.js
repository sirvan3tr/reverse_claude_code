async function* D07(A, Q, B, G) {
    let Z = !mt(),
        {
            permissionResult: Y,
            assistantMessage: J
        } = A,
        {
            toolUseID: X
        } = Y;
    if (!X) return;
    let I = J.message.content,
        W;
    if (Array.isArray(I)) {
        for (let z of I)
            if (z.type === "tool_use" && z.id === X) {
                W = z;
                break
            }
    }
    if (!W) return;
    let {
        name: K,
        input: V
    } = W;
    if (!Q.find((z) => z.name === K)) return;
    let D = {
            ...W,
            input: Y.behavior === "allow" ? Y.updatedInput : V
        },
        F = async () => ({
            ...Y,
            decisionReason: {
                type: "mode",
                mode: "default"
            }
        });
    if (B.push(J), Z) await uBA(B);
    yield {
        ...J,
        session_id: h0(),
        parent_tool_use_id: null
    };
    for await (let z of fF0([D], [J], F, G)) if (z.message) {
        if (B.push(z.message), Z) await uBA(B);
        yield {
            ...z.message,
            session_id: h0(),
            parent_tool_use_id: null
        }
    }
}

