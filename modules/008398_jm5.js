function jm5(A) {
    if (A === "*" || A.endsWith("/*")) return !0;
    let Q = A === "/" ? A : A.replace(/\/$/, "");
    if (Q === "/") return !0;
    let B = DE0();
    if (Q === B) return !0;
    if (Mm5(Q) === "/") return !0;
    return !1
}

