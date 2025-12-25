var Tk = U((sXZ, v72) => {
    class BY0 {
        constructor(A) {
            let Q = {},
                B = this._getOverriddenMethods(this, Q);
            for (let G of Object.keys(B))
                if (typeof B[G] === "function") Q[G] = A[G], A[G] = B[G]
        }
        _getOverriddenMethods() {
            throw Error("Not implemented")
        }
    }
    BY0.install = function(A, Q, B) {
        if (!A.__mixins) A.__mixins = [];
        for (let Z = 0; Z < A.__mixins.length; Z++)
            if (A.__mixins[Z].constructor === Q) return A.__mixins[Z];
        let G = new Q(A, B);
        return A.__mixins.push(G), G
    };
    v72.exports = BY0
});
