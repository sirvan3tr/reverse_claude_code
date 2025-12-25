function YQ0(A, Q, B) {
    if (!Q) return A + B;
    if (A.slice(-Q.length) != Q) throw Error("string ".concat(JSON.stringify(A), " doesn't end with suffix ").concat(JSON.stringify(Q), "; this is a bug"));
    return A.slice(0, -Q.length) + B
}

