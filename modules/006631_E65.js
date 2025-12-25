function E65(A, Q) {
    let B = {};
    for (let [G, Z] of Object.entries(A)) {
        let Y = `plugin:${Q}:${G}`;
        B[Y] = {
            ...Z,
            scope: "dynamic"
        }
    }
    return B
}

