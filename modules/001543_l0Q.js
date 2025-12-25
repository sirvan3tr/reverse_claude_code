var l0Q = O(() => {
    MzA();
    p0Q = d0Q.prototype;
    p0Q.append = function(Q, B) {
        this._pairs.push([Q, B])
    };
    p0Q.toString = function(Q) {
        let B = Q ? function(G) {
            return Q.call(this, G, m0Q)
        } : m0Q;
        return this._pairs.map(function(Z) {
            return B(Z[0]) + "=" + B(Z[1])
        }, "").join("&")
    };
    c0Q = d0Q
});

