function $V0(A) {
    if (Array.isArray(A)) return A.map($V0);
    if (A !== null && typeof A === "object") {
        let Q = {};
        for (let B of Object.keys(A).sort()) Q[B] = $V0(A[B]);
        return Q
    }
    return A
}

