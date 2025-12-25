function Id2(A, Q) {
    let B;
    for (let G = A.length - 1; G >= 0; G--) {
        let Z = A[G];
        if (!Z) continue;
        if (Z.type === "assistant" && Array.isArray(Z.message.content)) {
            let Y = Z.message.content.find((J) => J.type === "tool_use" && J.name === Q);
            if (Y) {
                B = Y.id;
                break
            }
        }
    }
    if (!B) return !1;
    for (let G = A.length - 1; G >= 0; G--) {
        let Z = A[G];
        if (!Z) continue;
        if (Z.type === "user" && Array.isArray(Z.message.content)) {
            let Y = Z.message.content.find((J) => J.type === "tool_result" && J.tool_use_id === B);
            if (Y) return Y.is_error !== !0
        }
    }
    return !1
}

