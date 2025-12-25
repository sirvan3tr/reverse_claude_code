var y0Q = U((Tf7, x0Q) => {
    var p04 = j0Q(),
        S0Q = p04("%Object.defineProperty%", !0),
        c04 = P0Q()(),
        l04 = Xw1(),
        i04 = VmA(),
        CmA = c04 ? Symbol.toStringTag : null;
    x0Q.exports = function(Q, B) {
        var G = arguments.length > 2 && !!arguments[2] && arguments[2].force,
            Z = arguments.length > 2 && !!arguments[2] && arguments[2].nonConfigurable;
        if (typeof G < "u" && typeof G !== "boolean" || typeof Z < "u" && typeof Z !== "boolean") throw new i04("if provided, the `overrideIfSet` and `nonConfigurable` options must be booleans");
        if (CmA && (G || !l04(Q, CmA)))
            if (S0Q) S0Q(Q, CmA, {
                configurable: !Z,
                enumerable: !1,
                value: B,
                writable: !1
            });
            else Q[CmA] = B
    }
});
