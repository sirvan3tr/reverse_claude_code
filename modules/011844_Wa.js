function Wa({
    content: A,
    startLine: Q
}) {
    if (!A) return "";
    return A.split(/\r?\n/).map((G, Z) => {
        let Y = Z + Q,
            J = String(Y);
        if (J.length >= 6) return `${J}→${G}`;
        return `${J.padStart(6," ")}→${G}`
    }).join(`
`)
}

