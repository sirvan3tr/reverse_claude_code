var xgB = U((lhG, SgB) => {
    var F_3 = "[object Object]";

    function E_3(A) {
        var Q = !1;
        if (A != null && typeof A.toString != "function") try {
            Q = !!(A + "")
        } catch (B) {}
        return Q
    }

    function z_3(A, Q) {
        return function(B) {
            return A(Q(B))
        }
    }
    var C_3 = Function.prototype,
        TgB = Object.prototype,
        PgB = C_3.toString,
        $_3 = TgB.hasOwnProperty,
        U_3 = PgB.call(Object),
        w_3 = TgB.toString,
        q_3 = z_3(Object.getPrototypeOf, Object);

    function N_3(A) {
        return !!A && typeof A == "object"
    }

    function L_3(A) {
        if (!N_3(A) || w_3.call(A) != F_3 || E_3(A)) return !1;
        var Q = q_3(A);
        if (Q === null) return !0;
        var B = $_3.call(Q, "constructor") && Q.constructor;
        return typeof B == "function" && B instanceof B && PgB.call(B) == U_3
    }
    SgB.exports = L_3
});
