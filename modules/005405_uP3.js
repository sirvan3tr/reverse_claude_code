function uP3(A) {
    let Q;
    return new Proxy({}, {
        get(B, G, Z) {
            return Q ?? (Q = A()), Reflect.get(Q, G, Z)
        },
        set(B, G, Z, Y) {
            return Q ?? (Q = A()), Reflect.set(Q, G, Z, Y)
        },
        has(B, G) {
            return Q ?? (Q = A()), Reflect.has(Q, G)
        },
        deleteProperty(B, G) {
            return Q ?? (Q = A()), Reflect.deleteProperty(Q, G)
        },
        ownKeys(B) {
            return Q ?? (Q = A()), Reflect.ownKeys(Q)
        },
        getOwnPropertyDescriptor(B, G) {
            return Q ?? (Q = A()), Reflect.getOwnPropertyDescriptor(Q, G)
        },
        defineProperty(B, G, Z) {
            return Q ?? (Q = A()), Reflect.defineProperty(Q, G, Z)
        }
    })
}

