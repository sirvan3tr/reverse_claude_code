function Q17(A, Q) {
    let B = Rr2(A, "next");
    if (B) {
        if (OK1(B)) return {
            detected: !0,
            package: "next",
            packageName: "next",
            version: B,
            packageManager: "pnpm",
            lockFilePath: Q
        };
        return null
    }
    for (let G of LK1) {
        let Z = Rr2(A, G);
        if (Z && qkA.includes(Z)) return {
            detected: !0,
            package: "react-server-dom",
            packageName: G,
            version: Z,
            packageManager: "pnpm",
            lockFilePath: Q
        }
    }
    return null
}

