function pt8(A, Q) {
    if (A.length === 0) return !1;
    let B = A[A.length - 1];
    if (Q.type === "cursorMove" && B.type === "cursorMove") return A[A.length - 1] = {
        type: "cursorMove",
        x: B.x + Q.x,
        y: B.y + Q.y
    }, !0;
    if (Q.type === "style" && B.type === "style") return A[A.length - 1] = Q, !0;
    if (Q.type === "hyperlink" && B.type === "hyperlink" && Q.uri === B.uri) return !0;
    if (Q.type === "cursorShow" && B.type === "cursorHide" || Q.type === "cursorHide" && B.type === "cursorShow") return A.pop(), !0;
    return !1
}
