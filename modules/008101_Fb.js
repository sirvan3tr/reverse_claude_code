function Fb(A) {
    let Q = A.filter((W) => W.source === "built-in"),
        B = A.filter((W) => W.source === "plugin"),
        G = A.filter((W) => W.source === "userSettings"),
        Z = A.filter((W) => W.source === "projectSettings"),
        Y = A.filter((W) => W.source === "policySettings"),
        J = A.filter((W) => W.source === "flagSettings"),
        X = [Q, B, G, Z, J, Y],
        I = new Map;
    for (let W of X)
        for (let K of W) I.set(K.agentType, K);
    return Array.from(I.values())
}

