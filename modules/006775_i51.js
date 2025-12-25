function i51(A, Q = 2) {
    if (A === null) return "null";
    if (Array.isArray(A)) {
        if (A.length === 0) return "[]";
        return `[${i51(A[0],Q-1)}]`
    }
    if (typeof A === "object") {
        if (Q <= 0) return "{...}";
        let G = Object.entries(A).slice(0, 10).map(([Y, J]) => `${Y}: ${i51(J,Q-1)}`),
            Z = Object.keys(A).length > 10 ? ", ..." : "";
        return `{${G.join(", ")}${Z}}`
    }
    return typeof A
}
