function zWA(A) {
    let Q = [];
    return {
        expanded: A.replace(/\$\{([^}]+)\}/g, (G, Z) => {
            let [Y, J] = Z.split(":-", 2), X = process.env[Y];
            if (X !== void 0) return X;
            if (J !== void 0) return J;
            return Q.push(Y), G
        }),
        missingVars: Q
    }
}
