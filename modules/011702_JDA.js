function JDA(A) {
    let B = v5()?.minimumVersion;
    if (!B) return !1;
    let G = !zD1.gte(A, B, {
        loose: !0
    });
    if (G) k(`Skipping update to ${A} - below minimumVersion ${B}`);
    return G
}

