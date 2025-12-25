function c29(A, Q) {
    let {
        name: B,
        marketplace: G
    } = TWA(A);
    return Q.find((Z) => {
        if (Z.name === A || Z.name === B) return !0;
        if (G && Z.source) return Z.name === B && Z.source.includes(`@${G}`);
        return !1
    })
}

