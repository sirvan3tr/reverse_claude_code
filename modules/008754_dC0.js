function dC0(A, Q) {
    let G = fa5(Q).safeParse(A);
    if (G.success) return {
        value: G.data,
        isValid: !0
    };
    return {
        isValid: !1,
        error: G.error.errors.map((Z) => Z.message).join("; ")
    }
}

