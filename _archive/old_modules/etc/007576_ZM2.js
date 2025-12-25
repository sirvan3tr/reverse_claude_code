function ZM2(A) {
    let Q = [];
    for (let B of Object.keys(A.shellSettings)) Q.push(B);
    for (let B of Object.keys(A.envVars)) Q.push(B);
    if (A.hasHooks) Q.push("hooks");
    return Q
}
