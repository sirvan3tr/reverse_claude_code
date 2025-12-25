function xcB(A, Q) {
    let B = new TX({
        check: "custom",
        ...mB.normalizeParams(Q)
    });
    return B._zod.check = A, B
}

