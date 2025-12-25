var q0Q = U((Mf7, w0Q) => {
    var C0Q = Gw1(),
        $0Q = Zw1(),
        U0Q = z0Q();
    w0Q.exports = C0Q ? function(Q) {
        return C0Q(Q)
    } : $0Q ? function(Q) {
        if (!Q || typeof Q !== "object" && typeof Q !== "function") throw TypeError("getProto: not an object");
        return $0Q(Q)
    } : U0Q ? function(Q) {
        return U0Q(Q)
    } : null
});
