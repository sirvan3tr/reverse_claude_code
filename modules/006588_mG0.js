function mG0(A, Q) {
    if (typeof A === "string") {
        let B = A;
        for (let [G, Z] of Object.entries(Q)) {
            let Y = new RegExp(`\\$\\{${G}\\}`, "g");
            if (B.match(Y))
                if (Array.isArray(Z)) console.warn(`Cannot replace ${G} with array value in string context: "${A}"`, {
                    key: G,
                    replacement: Z
                });
                else B = B.replace(Y, Z)
        }
        return B
    } else if (Array.isArray(A)) {
        let B = [];
        for (let G of A)
            if (typeof G === "string" && G.match(/^\$\{user_config\.[^}]+\}$/)) {
                let Z = G.match(/^\$\{([^}]+)\}$/)?.[1];
                if (Z && Q[Z]) {
                    let Y = Q[Z];
                    if (Array.isArray(Y)) B.push(...Y);
                    else B.push(Y)
                } else B.push(G)
            } else B.push(mG0(G, Q));
        return B
    } else if (A && typeof A === "object") {
        let B = {};
        for (let [G, Z] of Object.entries(A)) B[G] = mG0(Z, Q);
        return B
    }
    return A
}
