class KF {
    constructor() {
        this.value = "valid"
    }
    dirty() {
        if (this.value === "valid") this.value = "dirty"
    }
    abort() {
        if (this.value !== "aborted") this.value = "aborted"
    }
    static mergeArray(A, Q) {
        let B = [];
        for (let G of Q) {
            if (G.status === "aborted") return M4;
            if (G.status === "dirty") A.dirty();
            B.push(G.value)
        }
        return {
            status: A.value,
            value: B
        }
    }
    static async mergeObjectAsync(A, Q) {
        let B = [];
        for (let G of Q) {
            let Z = await G.key,
                Y = await G.value;
            B.push({
                key: Z,
                value: Y
            })
        }
        return KF.mergeObjectSync(A, B)
    }
    static mergeObjectSync(A, Q) {
        let B = {};
        for (let G of Q) {
            let {
                key: Z,
                value: Y
            } = G;
            if (Z.status === "aborted") return M4;
            if (Y.status === "aborted") return M4;
            if (Z.status === "dirty") A.dirty();
            if (Y.status === "dirty") A.dirty();
            if (Z.value !== "__proto__" && (typeof Y.value < "u" || G.alwaysSet)) B[Z.value] = Y.value
        }
        return {
            status: A.value,
            value: B
        }
    }
}
