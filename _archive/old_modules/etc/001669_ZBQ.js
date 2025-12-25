var ZBQ = O(() => {
    cq();
    vmA = {};
    ["object", "boolean", "number", "function", "string", "symbol"].forEach((A, Q) => {
        vmA[A] = function(G) {
            return typeof G === A || "a" + (Q < 1 ? "n " : " ") + A
        }
    });
    GBQ = {};
    vmA.transitional = function(Q, B, G) {
        function Z(Y, J) {
            return "[Axios v" + ze + "] Transitional option '" + Y + "'" + J + (G ? ". " + G : "")
        }
        return (Y, J, X) => {
            if (Q === !1) throw new Y2(Z(J, " has been removed" + (B ? " in " + B : "")), Y2.ERR_DEPRECATED);
            if (B && !GBQ[J]) GBQ[J] = !0, console.warn(Z(J, " has been deprecated since v" + B + " and will be removed in the near future"));
            return Q ? Q(Y, J, X) : !0
        }
    };
    vmA.spelling = function(Q) {
        return (B, G) => {
            return console.warn(`${G} is likely a misspelling of ${Q}`), !0
        }
    };
    bzA = {
        assertOptions: UB4,
        validators: vmA
    }
});
