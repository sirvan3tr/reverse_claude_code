function B17(A, Q) {
    if (!A.packages) return null;
    if ("next" in A.packages) {
        let B = A.packages.next;
        if (Array.isArray(B) && B[0]) {
            let G = B[0].match(/^next@(.+)$/);
            if (G?.[1]) {
                if (OK1(G[1])) return {
                    detected: !0,
                    package: "next",
                    packageName: "next",
                    version: G[1],
                    packageManager: "bun",
                    lockFilePath: Q
                };
                return null
            }
        }
    }
    for (let B of LK1)
        if (B in A.packages) {
            let G = A.packages[B];
            if (Array.isArray(G) && G[0]) {
                let Z = G[0].match(new RegExp(`^${B}@(.+)$`));
                if (Z?.[1] && qkA.includes(Z[1])) return {
                    detected: !0,
                    package: "react-server-dom",
                    packageName: B,
                    version: Z[1],
                    packageManager: "bun",
                    lockFilePath: Q
                }
            }
        } return null
}

