function eA7(A, Q) {
    let B = A.packages?.["node_modules/next"]?.version,
        G = A.dependencies?.next?.version,
        Z = B || G;
    if (Z) {
        if (OK1(Z)) return {
            detected: !0,
            package: "next",
            packageName: "next",
            version: Z,
            packageManager: "npm",
            lockFilePath: Q
        };
        return null
    }
    for (let Y of LK1) {
        let J = A.packages?.[`node_modules/${Y}`]?.version;
        if (J && qkA.includes(J)) return {
            detected: !0,
            package: "react-server-dom",
            packageName: Y,
            version: J,
            packageManager: "npm",
            lockFilePath: Q
        };
        let X = A.dependencies?.[Y]?.version;
        if (X && qkA.includes(X)) return {
            detected: !0,
            package: "react-server-dom",
            packageName: Y,
            version: X,
            packageManager: "npm",
            lockFilePath: Q
        }
    }
    return null
}

