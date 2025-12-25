function Ba(A, Q, B) {
    let G = (Z) => Object.defineProperty(A, Q, {
        value: Z,
        enumerable: !0,
        writable: !0
    });
    return Object.defineProperty(A, Q, {
        configurable: !0,
        enumerable: !0,
        get() {
            let Z = B();
            return G(Z), Z
        },
        set(Z) {
            G(Z)
        }
    }), A
}
