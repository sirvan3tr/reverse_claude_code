function KS0(A, Q) {
    let B = r9(Q);
    return A.signal.addEventListener("abort", () => B.abort(A.signal.reason), {
        once: !0
    }), B
}
