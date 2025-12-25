function JiQ(A, Q = {}) {
    let B = {};
    for (let [G, Z] of Object.entries(Q))
        if (Z !== void 0) B[G] = String(Z);
    for (let [G, Z] of Object.entries(A)) {
        if (Z === void 0) continue;
        if (G === "envContext") B.env = JSON.stringify(Z);
        else if (G === "processMetrics") B.process = JSON.stringify(Z);
        else B[G] = String(Z)
    }
    return B
}

