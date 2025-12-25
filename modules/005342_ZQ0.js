function ZQ0(A, Q, B) {
    if (A.slice(0, Q.length) != Q) throw Error("string ".concat(JSON.stringify(A), " doesn't start with prefix ").concat(JSON.stringify(Q), "; this is a bug"));
    return B + A.slice(Q.length)
}

