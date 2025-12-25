function CM0(A) {
    if (!A) return null;
    let Q = {},
        B = Object.keys(A).sort();
    for (let G of B) {
        let Z = A[G];
        if (!Z) continue;
        let Y = [...Z].sort((J, X) => {
            let I = J.matcher || "",
                W = X.matcher || "";
            return I.localeCompare(W)
        });
        Q[G] = Y.map((J) => ({
            matcher: J.matcher,
            hooks: [...J.hooks].sort((X, I) => d$(X).localeCompare(d$(I)))
        }))
    }
    return Q
}

