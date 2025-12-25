function b39(A, Q = {}) {
    let {
        showValues: B = !0,
        hideFunctions: G = !1,
        themeName: Z = "dark",
        treeCharColors: Y = {}
    } = Q, J = [], X = new WeakSet;

    function I(V, H) {
        if (!H) return V;
        return sQ(H, Z)(V)
    }

    function W(V, H, D, F = 0) {
        if (typeof V === "string") {
            J.push(H + I(V, Y.value));
            return
        }
        if (typeof V !== "object" || V === null) {
            if (B) {
                let z = String(V);
                J.push(H + I(z, Y.value))
            }
            return
        }
        if (X.has(V)) {
            J.push(H + I("[Circular]", Y.value));
            return
        }
        X.add(V);
        let E = Object.keys(V).filter((z) => {
            let $ = V[z];
            if (G && typeof $ === "function") return !1;
            return !0
        });
        E.forEach((z, $) => {
            let L = V[z],
                N = $ === E.length - 1,
                M = F === 0 && $ === 0 ? "" : H,
                R = N ? RbA.lastBranch : RbA.branch,
                j = I(R, Y.treeChar),
                P = z.trim() === "" ? "" : I(z, Y.key),
                b = M + j + (P ? " " + P : ""),
                S = z.trim() !== "";
            if (L && typeof L === "object" && X.has(L)) {
                let u = I("[Circular]", Y.value);
                J.push(b + (S ? ": " : b ? " " : "") + u)
            } else if (L && typeof L === "object" && !Array.isArray(L)) {
                J.push(b);
                let u = N ? RbA.empty : RbA.line,
                    g = I(u, Y.treeChar),
                    s = M + g + " ";
                W(L, s, N, F + 1)
            } else if (Array.isArray(L)) J.push(b + (S ? ": " : b ? " " : "") + "[Array(" + L.length + ")]");
            else if (B) {
                let u = typeof L === "function" ? "[Function]" : String(L),
                    g = I(u, Y.value);
                b += (S ? ": " : b ? " " : "") + g, J.push(b)
            } else J.push(b)
        })
    }
    let K = Object.keys(A);
    if (K.length === 0) return I("(empty)", Y.value);
    if (K.length === 1 && K[0] !== void 0 && K[0].trim() === "" && typeof A[K[0]] === "string") {
        let V = K[0],
            H = I(RbA.lastBranch, Y.treeChar),
            D = I(A[V], Y.value);
        return H + " " + D
    }
    return W(A, "", !0), J.join(`
`)
}
