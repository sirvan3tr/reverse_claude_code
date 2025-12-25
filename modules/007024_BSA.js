function BSA(A) {
    if (!A || typeof A !== "object") return null;
    let Q = A,
        B = 5,
        G = 0;
    while (Q && G < B) {
        if (Q instanceof Error && "code" in Q && typeof Q.code === "string") {
            let Z = Q.code,
                Y = UX5.has(Z);
            return {
                code: Z,
                message: Q.message,
                isSSLError: Y
            }
        }
        if (Q instanceof Error && "cause" in Q && Q.cause !== Q) Q = Q.cause, G++;
        else break
    }
    return null
}

