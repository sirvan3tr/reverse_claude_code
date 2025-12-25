function Hq(A, Q) {
    if (typeof A === "function") return A(Q);
    if (A && typeof A === "object" && pw0 in A) return A[pw0](Q);
    if (A instanceof Date) return new A.constructor(Q);
    return new Date(Q)
}
