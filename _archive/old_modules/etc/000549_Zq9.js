function Zq9(A, Q) {
    if (Q === "constructor" && typeof A[Q] === "function") return;
    if (Q == "__proto__") return;
    return A[Q]
}
