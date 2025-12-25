function i90(A, Q, B) {
    let G = LB(B);
    return G.abort ?? (G.abort = !0), new A({
        type: "custom",
        check: "custom",
        fn: Q,
        ...G
    })
}

