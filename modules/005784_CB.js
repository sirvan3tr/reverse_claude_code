function CB(A, Q) {
    let B = {
        type: "object",
        get shape() {
            return mB.assignProp(this, "shape", {
                ...A
            }), this.shape
        },
        ...mB.normalizeParams(Q)
    };
    return new U41(B)
}

