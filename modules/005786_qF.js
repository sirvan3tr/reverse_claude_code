function qF(A, Q) {
    return new U41({
        type: "object",
        get shape() {
            return mB.assignProp(this, "shape", {
                ...A
            }), this.shape
        },
        catchall: EW(),
        ...mB.normalizeParams(Q)
    })
}

