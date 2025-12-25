function Hy3(A, Q = {
    error: `Input not instance of ${A.name}`
}) {
    let B = new q41({
        type: "custom",
        check: "custom",
        fn: (G) => G instanceof A,
        abort: !0,
        ...mB.normalizeParams(Q)
    });
    return B._zod.bag.Class = A, B
}

