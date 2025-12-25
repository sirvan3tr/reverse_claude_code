function EbA(A) {
    for (let Q = A.length - 1; Q >= 0; Q--) {
        let B = A[Q];
        if (B && B.type === "assistant") {
            let Z = B.message.content;
            if (Array.isArray(Z)) return Z.some((Y) => Y.type === "tool_use")
        }
    }
    return !1
}

