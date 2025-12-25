function CzA(A, Q, B) {
    if (typeof A === "string") return Q + "" === A;
    if (typeof A === "number") return Q * 1 === A;
    if (typeof A === "boolean") return Q !== null && !!Q === A;
    if (A === null) return Q === null;
    if (Array.isArray(A) || !WAQ(A)) return JSON.stringify(Q) === JSON.stringify(A);
    for (let G in A)
        if (!FA4(G, Q, A[G], B)) return !1;
    return !0
}

