async function Xq0() {
    let A = zQ(),
        Q = [];
    if (A.enabledPlugins) {
        for (let [B, G] of Object.entries(A.enabledPlugins))
            if (B.includes("@") && G) Q.push(B)
    }
    return Q
}

