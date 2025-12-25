function K4A(A) {
    let Q = Uo5();
    if (!Q) return null;
    switch (A) {
        case "warning":
            return `/model ${Q.alias} for more context`;
        case "tip":
            return `Tip: You have access to ${Q.name} with ${Q.multiplier}x more context`;
        default:
            return null
    }
}
