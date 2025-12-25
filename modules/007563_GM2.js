function GM2(A, Q) {
    let B = oVA(A),
        G = oVA(Q);
    if (!vY1(G)) return !1;
    if (!vY1(B)) return !0;
    let Z = JSON.stringify({
            shellSettings: B.shellSettings,
            envVars: B.envVars,
            hooks: B.hooks
        }),
        Y = JSON.stringify({
            shellSettings: G.shellSettings,
            envVars: G.envVars,
            hooks: G.hooks
        });
    return Z !== Y
}

