function C12(A) {
    return A.filter((Q) => {
        if (Q.type === "progress") return !1;
        if (Q.type === "attachment" && X12() !== "ant") return !1;
        return !0
    })
}
