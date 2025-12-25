function NP3(A, Q) {
    if (typeof A != "object" || !A) return A;
    var B = A[Symbol.toPrimitive];
    if (B !== void 0) {
        var G = B.call(A, Q || "default");
        if (typeof G != "object") return G;
        throw TypeError("@@toPrimitive must return a primitive value.")
    }
    return (Q === "string" ? String : Number)(A)
}

