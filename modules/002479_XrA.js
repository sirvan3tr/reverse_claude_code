function XrA(A) {
    let Q = CD8();
    if (!Q) return !1;
    if (Q === "*") return !0;
    try {
        let B = new URL(A),
            G = B.hostname.toLowerCase(),
            Z = B.port || (B.protocol === "https:" ? "443" : "80"),
            Y = `${G}:${Z}`;
        return Q.split(/[,\s]+/).filter(Boolean).some((X) => {
            if (X = X.toLowerCase().trim(), X.includes(":")) return Y === X;
            if (X.startsWith(".")) {
                let I = X;
                return G === X.substring(1) || G.endsWith(I)
            }
            return G === X
        })
    } catch {
        return !1
    }
}

