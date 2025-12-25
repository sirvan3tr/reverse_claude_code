var fD0 = U((vvZ, lS2) => {
    var Wb5 = LHA(),
        Kb5 = Nz();

    function Vb5(A) {
        return 48 <= A && A <= 57 || 65 <= A && A <= 70 || 97 <= A && A <= 102
    }

    function Hb5(A) {
        return 48 <= A && A <= 55
    }

    function Db5(A) {
        return 48 <= A && A <= 57
    }

    function Fb5(A) {
        if (A === null) return !1;
        var Q = A.length,
            B = 0,
            G = !1,
            Z;
        if (!Q) return !1;
        if (Z = A[B], Z === "-" || Z === "+") Z = A[++B];
        if (Z === "0") {
            if (B + 1 === Q) return !0;
            if (Z = A[++B], Z === "b") {
                B++;
                for (; B < Q; B++) {
                    if (Z = A[B], Z === "_") continue;
                    if (Z !== "0" && Z !== "1") return !1;
                    G = !0
                }
                return G && Z !== "_"
            }
            if (Z === "x") {
                B++;
                for (; B < Q; B++) {
                    if (Z = A[B], Z === "_") continue;
                    if (!Vb5(A.charCodeAt(B))) return !1;
                    G = !0
                }
                return G && Z !== "_"
            }
            if (Z === "o") {
                B++;
                for (; B < Q; B++) {
                    if (Z = A[B], Z === "_") continue;
                    if (!Hb5(A.charCodeAt(B))) return !1;
                    G = !0
                }
                return G && Z !== "_"
            }
        }
        if (Z === "_") return !1;
        for (; B < Q; B++) {
            if (Z = A[B], Z === "_") continue;
            if (!Db5(A.charCodeAt(B))) return !1;
            G = !0
        }
        if (!G || Z === "_") return !1;
        return !0
    }

    function Eb5(A) {
        var Q = A,
            B = 1,
            G;
        if (Q.indexOf("_") !== -1) Q = Q.replace(/_/g, "");
        if (G = Q[0], G === "-" || G === "+") {
            if (G === "-") B = -1;
            Q = Q.slice(1), G = Q[0]
        }
        if (Q === "0") return 0;
        if (G === "0") {
            if (Q[1] === "b") return B * parseInt(Q.slice(2), 2);
            if (Q[1] === "x") return B * parseInt(Q.slice(2), 16);
            if (Q[1] === "o") return B * parseInt(Q.slice(2), 8)
        }
        return B * parseInt(Q, 10)
    }

    function zb5(A) {
        return Object.prototype.toString.call(A) === "[object Number]" && (A % 1 === 0 && !Wb5.isNegativeZero(A))
    }
    lS2.exports = new Kb5("tag:yaml.org,2002:int", {
        kind: "scalar",
        resolve: Fb5,
        construct: Eb5,
        predicate: zb5,
        represent: {
            binary: function(A) {
                return A >= 0 ? "0b" + A.toString(2) : "-0b" + A.toString(2).slice(1)
            },
            octal: function(A) {
                return A >= 0 ? "0o" + A.toString(8) : "-0o" + A.toString(8).slice(1)
            },
            decimal: function(A) {
                return A.toString(10)
            },
            hexadecimal: function(A) {
                return A >= 0 ? "0x" + A.toString(16).toUpperCase() : "-0x" + A.toString(16).toUpperCase().slice(1)
            }
        },
        defaultStyle: "decimal",
        styleAliases: {
            binary: [2, "bin"],
            octal: [8, "oct"],
            decimal: [10, "dec"],
            hexadecimal: [16, "hex"]
        }
    })
});
