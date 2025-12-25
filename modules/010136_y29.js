function y29(A) {
    let Q = new Set,
        B = null;
    for (let [G, Z] of Object.entries(A)) {
        if (!x29(Z)) continue;
        if (!B && typeof Z.command === "string") B = Z.command;
        let Y = Z.extensionToLanguage;
        if (x29(Y))
            for (let J of Object.keys(Y)) Q.add(J.toLowerCase())
    }
    if (!B || Q.size === 0) return null;
    return {
        extensions: Q,
        command: B
    }
}
