function t6(A) {
    let Q = eB4([...A]);
    if (Q.success) return Q.quoted;
    try {
        let B = A.map((G) => {
            if (G === null || G === void 0) return String(G);
            let Z = typeof G;
            if (Z === "string" || Z === "number" || Z === "boolean") return String(G);
            return JSON.stringify(G)
        });
        return G5A.quote(B)
    } catch (B) {
        if (B instanceof Error) t(B);
        throw Error("Failed to quote shell arguments safely")
    }
}
