var z0Q = U((Of7, E0Q) => {
    var H04 = K0Q(),
        V0Q = Qw1(),
        D0Q;
    try {
        D0Q = [].__proto__ === Array.prototype
    } catch (A) {
        if (!A || typeof A !== "object" || !("code" in A) || A.code !== "ERR_PROTO_ACCESS") throw A
    }
    var Jw1 = !!D0Q && V0Q && V0Q(Object.prototype, "__proto__"),
        F0Q = Object,
        H0Q = F0Q.getPrototypeOf;
    E0Q.exports = Jw1 && typeof Jw1.get === "function" ? H04([Jw1.get]) : typeof H0Q === "function" ? function(Q) {
        return H0Q(Q == null ? Q : F0Q(Q))
    } : !1
});
