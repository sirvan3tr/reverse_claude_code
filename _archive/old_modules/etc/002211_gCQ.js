var gCQ = U((Ut4) => {
    var Ct4 = (A, Q, B) => {
            if (!(Q in A)) return;
            if (A[Q] === "true") return !0;
            if (A[Q] === "false") return !1;
            throw Error(`Cannot load ${B} "${Q}". Expected "true" or "false", got ${A[Q]}.`)
        },
        $t4 = (A, Q, B) => {
            if (!(Q in A)) return;
            let G = parseInt(A[Q], 10);
            if (Number.isNaN(G)) throw TypeError(`Cannot load ${B} '${Q}'. Expected number, got '${A[Q]}'.`);
            return G
        };
    Ut4.SelectorType = void 0;
    (function(A) {
        A.ENV = "env", A.CONFIG = "shared config entry"
    })(Ut4.SelectorType || (Ut4.SelectorType = {}));
    Ut4.booleanSelector = Ct4;
    Ut4.numberSelector = $t4
});
