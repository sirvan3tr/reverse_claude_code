function I1A(A, Q = {}) {
    let {
        now: B = new Date,
        ...G
    } = Q;
    if (A > B) return VrA(A, {
        ...G,
        now: B
    });
    return VrA(A, {
        ...G,
        numeric: "always",
        now: B
    })
}

