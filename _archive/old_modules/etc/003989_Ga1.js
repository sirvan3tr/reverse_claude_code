function Ga1(A, Q) {
    if (!A || typeof A !== "object" || Array.isArray(A)) return A;
    return Object.defineProperty(A, "_request_id", {
        value: Q.headers.get("request-id"),
        enumerable: !1
    })
}
