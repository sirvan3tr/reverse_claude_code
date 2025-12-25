function dEB(A, Q) {
    let B = typeof A === "function" ? A(Q) : typeof A === "string" ? {
        message: A
    } : A;
    return typeof B === "string" ? {
        message: B
    } : B
}

