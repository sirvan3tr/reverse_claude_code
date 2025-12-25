function kD9(A, Q = {}, B) {
    if (A.protocol === "ws:" || A.protocol === "wss:") return new LR0(A, Q, B);
    else throw Error(`Unsupported protocol: ${A.protocol}`)
}
