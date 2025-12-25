function $23(A) {
    if (typeof A === "function") return A;
    if (typeof A === "string") return (Q) => A === Q;
    if (A instanceof RegExp) return (Q) => A.test(Q);
    if (typeof A === "object" && A !== null) return (Q) => {
        if (A.path === Q) return !0;
        if (A.recursive) {
            let B = l3.relative(A.path, Q);
            if (!B) return !1;
            return !B.startsWith("..") && !l3.isAbsolute(B)
        }
        return !1
    };
    return () => !1
}

