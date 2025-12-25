function VB7(A) {
    let Q = A.toLowerCase(),
        B = x4();
    for (let [G, Z] of Object.entries(KB7)) {
        let Y = Z.retirementDates[B];
        if (!Q.includes(G) || !Y) continue;
        return {
            isDeprecated: !0,
            modelName: Z.modelName,
            retirementDate: Y
        }
    }
    return {
        isDeprecated: !1
    }
}

