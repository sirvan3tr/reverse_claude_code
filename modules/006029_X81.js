function X81(A, Q) {
    if (!A || Q === null || typeof Q !== "object") return;
    if (A.type === "object" && A.properties && typeof A.properties === "object") {
        let B = Q,
            G = A.properties;
        for (let Z of Object.keys(G)) {
            let Y = G[Z];
            if (B[Z] === void 0 && Object.prototype.hasOwnProperty.call(Y, "default")) B[Z] = Y.default;
            if (B[Z] !== void 0) X81(Y, B[Z])
        }
    }
    if (Array.isArray(A.anyOf))
        for (let B of A.anyOf) X81(B, Q);
    if (Array.isArray(A.oneOf))
        for (let B of A.oneOf) X81(B, Q)
}

