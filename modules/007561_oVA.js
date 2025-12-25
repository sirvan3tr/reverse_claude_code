function oVA(A) {
    if (!A) return {
        shellSettings: {},
        envVars: {},
        hasHooks: !1
    };
    let Q = {};
    for (let Z of BM2) {
        let Y = A[Z];
        if (typeof Y === "string" && Y.length > 0) Q[Z] = Y
    }
    let B = {};
    if (A.env && typeof A.env === "object") {
        for (let [Z, Y] of Object.entries(A.env))
            if (typeof Y === "string" && Y.length > 0) {
                if (!kxA.has(Z.toUpperCase())) B[Z] = Y
            }
    }
    let G = A.hooks !== void 0 && A.hooks !== null && typeof A.hooks === "object" && Object.keys(A.hooks).length > 0;
    return {
        shellSettings: Q,
        envVars: B,
        hasHooks: G,
        hooks: G ? A.hooks : void 0
    }
}

