function Sa(A) {
    if (typeof A === "string") return Ds3(A);
    if (Array.isArray(A)) return A.map(Sa);
    if (A !== null && typeof A === "object") {
        let Q = {};
        for (let [B, G] of Object.entries(A)) Q[Sa(B)] = Sa(G);
        return Q
    }
    return A
}

