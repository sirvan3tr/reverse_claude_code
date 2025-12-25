async function P29(A) {
    if (!A || !A.trim()) return k("[binaryCheck] Empty command provided, returning false"), !1;
    let Q = A.trim(),
        B = T29.get(Q);
    if (B !== void 0) return k(`[binaryCheck] Cache hit for '${Q}': ${B}`), B;
    let G = kQ(),
        Z;
    if (G === "windows") Z = "where";
    else if (Z = "which", G === "unknown") k("[binaryCheck] Unknown platform, defaulting to 'which'");
    let Y = await WQ(Z, [Q], {
            timeout: 5000,
            useCwd: !1
        }),
        J = Y.code === 0;
    return T29.set(Q, J), k(`[binaryCheck] Binary '${Q}' ${J?"found":"not found"} (exit code: ${Y.code})`), J
}
