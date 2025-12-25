function pp1(A, {
    include: Q,
    exclude: B
} = {}) {
    let G = (Z) => {
        let Y = (J) => typeof J === "string" ? Z === J : J.test(Z);
        if (Q) return Q.some(Y);
        if (B) return !B.some(Y);
        return !0
    };
    for (let [Z, Y] of wo8(A.constructor.prototype)) {
        if (Y === "constructor" || !G(Y)) continue;
        let J = Reflect.getOwnPropertyDescriptor(Z, Y);
        if (J && typeof J.value === "function") A[Y] = A[Y].bind(A)
    }
    return A
}
