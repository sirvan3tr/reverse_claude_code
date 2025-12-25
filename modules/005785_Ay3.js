function Ay3(A, Q) {
    return new U41({
        type: "object",
        get shape() {
            return mB.assignProp(this, "shape", {
                ...A
            }), this.shape
        },
        catchall: C41(),
        ...mB.normalizeParams(Q)
    })
}

