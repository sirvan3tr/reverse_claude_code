function o27(A) {
    let Q = [],
        B = [];
    for (let G = A.length - 1; G >= 0; G--) {
        let Z = A[G];
        if (Z.type === "attachment") B.unshift(Z);
        else if ((Z.type === "assistant" || Z.type === "user" && Array.isArray(Z.message.content) && Z.message.content[0]?.type === "tool_result") && B.length > 0) Q.unshift(Z, ...B), B.length = 0;
        else Q.unshift(Z)
    }
    return Q.unshift(...B), Q
}

