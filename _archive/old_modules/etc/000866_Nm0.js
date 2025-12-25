var Nm0 = U((IR7, qm0) => {
    var XR7 = LA("fs"),
        ogA;
    if (process.platform === "win32" || global.TESTING_WINDOWS) ogA = Em0();
    else ogA = wm0();
    qm0.exports = Q$1;
    Q$1.sync = qd9;

    function Q$1(A, Q, B) {
        if (typeof Q === "function") B = Q, Q = {};
        if (!B) {
            if (typeof Promise !== "function") throw TypeError("callback not provided");
            return new Promise(function(G, Z) {
                Q$1(A, Q || {}, function(Y, J) {
                    if (Y) Z(Y);
                    else G(J)
                })
            })
        }
        ogA(A, Q || {}, function(G, Z) {
            if (G) {
                if (G.code === "EACCES" || Q && Q.ignoreErrors) G = null, Z = !1
            }
            B(G, Z)
        })
    }

    function qd9(A, Q) {
        try {
            return ogA.sync(A, Q || {})
        } catch (B) {
            if (Q && Q.ignoreErrors || B.code === "EACCES") return !1;
            else throw B
        }
    }
});
