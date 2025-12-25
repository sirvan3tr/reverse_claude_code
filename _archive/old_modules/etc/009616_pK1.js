function pK1(A, Q, B, G) {
    let Z;
    if (A.getPath && Q) {
        let Y = A.inputSchema.safeParse(Q);
        if (Y.success) {
            let J = A.getPath(Y.data);
            if (J) Z = fHA(J)
        }
    }
    return {
        decision: B,
        source: G,
        tool_name: A.name,
        ...Z && {
            language: Z
        }
    }
}
