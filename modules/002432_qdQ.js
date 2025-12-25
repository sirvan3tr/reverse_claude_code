var qdQ = U((rAG, wdQ) => {
    var qI8 = ZoA();
    wdQ.exports = (A) => {
        let Q = A?.maxRedirections;
        return (B) => {
            return function(Z, Y) {
                let {
                    maxRedirections: J = Q,
                    ...X
                } = Z;
                if (!J) return B(Z, Y);
                let I = new qI8(B, J, Z, Y);
                return B(X, I)
            }
        }
    }
});
