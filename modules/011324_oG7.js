function oG7(A, Q) {
    let B = 0,
        G = Q === null || Q === void 0;
    for (let Z of A) {
        if (!G) {
            if (Z.uuid === Q) G = !0;
            continue
        }
        if (Z.type === "assistant") {
            let J = Z.message.content;
            if (Array.isArray(J)) B += J.filter((X) => X.type === "tool_use").length
        }
    }
    return B
}

