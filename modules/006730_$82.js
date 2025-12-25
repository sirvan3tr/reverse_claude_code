function $82(A) {
    if (A.type !== void 0 && A.type !== "stdio") return null;
    let Q = A;
    return [Q.command, ...Q.args]
}

