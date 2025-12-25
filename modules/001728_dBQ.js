var dBQ = U((Hd7, mBQ) => {
    var uBQ = "(?:" + ["\\|\\|", "\\&\\&", ";;", "\\|\\&", "\\<\\(", "\\<\\<\\<", ">>", ">\\&", "<\\&", "[&;()|<>]"].join("|") + ")",
        bBQ = new RegExp("^" + uBQ + "$"),
        fBQ = "|&;()<> \\t",
        dB4 = '"((\\\\"|[^"])*?)"',
        pB4 = "'((\\\\'|[^'])*?)'",
        cB4 = /^#$/,
        hBQ = "'",
        gBQ = '"',
        Hq1 = "$",
        $e = "",
        lB4 = 4294967296;
    for (hmA = 0; hmA < 4; hmA++) $e += (lB4 * Math.random()).toString(16);
    var hmA, iB4 = new RegExp("^" + $e);

    function nB4(A, Q) {
        var B = Q.lastIndex,
            G = [],
            Z;
        while (Z = Q.exec(A))
            if (G.push(Z), Q.lastIndex === Z.index) Q.lastIndex += 1;
        return Q.lastIndex = B, G
    }

    function aB4(A, Q, B) {
        var G = typeof A === "function" ? A(B) : A[B];
        if (typeof G > "u" && B != "") G = "";
        else if (typeof G > "u") G = "$";
        if (typeof G === "object") return Q + $e + JSON.stringify(G) + $e;
        return Q + G
    }

    function oB4(A, Q, B) {
        if (!B) B = {};
        var G = B.escape || "\\",
            Z = "(\\" + G + `['"` + fBQ + `]|[^\\s'"` + fBQ + "])+",
            Y = new RegExp(["(" + uBQ + ")", "(" + Z + "|" + dB4 + "|" + pB4 + ")+"].join("|"), "g"),
            J = nB4(A, Y);
        if (J.length === 0) return [];
        if (!Q) Q = {};
        var X = !1;
        return J.map(function(I) {
            var W = I[0];
            if (!W || X) return;
            if (bBQ.test(W)) return {
                op: W
            };
            var K = !1,
                V = !1,
                H = "",
                D = !1,
                F;

            function E() {
                F += 1;
                var L, N, M = W.charAt(F);
                if (M === "{") {
                    if (F += 1, W.charAt(F) === "}") throw Error("Bad substitution: " + W.slice(F - 2, F + 1));
                    if (L = W.indexOf("}", F), L < 0) throw Error("Bad substitution: " + W.slice(F));
                    N = W.slice(F, L), F = L
                } else if (/[*@#?$!_-]/.test(M)) N = M, F += 1;
                else {
                    var R = W.slice(F);
                    if (L = R.match(/[^\w\d_]/), !L) N = R, F = W.length;
                    else N = R.slice(0, L.index), F += L.index - 1
                }
                return aB4(Q, "", N)
            }
            for (F = 0; F < W.length; F++) {
                var z = W.charAt(F);
                if (D = D || !K && (z === "*" || z === "?"), V) H += z, V = !1;
                else if (K)
                    if (z === K) K = !1;
                    else if (K == hBQ) H += z;
                else if (z === G)
                    if (F += 1, z = W.charAt(F), z === gBQ || z === G || z === Hq1) H += z;
                    else H += G + z;
                else if (z === Hq1) H += E();
                else H += z;
                else if (z === gBQ || z === hBQ) K = z;
                else if (bBQ.test(z)) return {
                    op: W
                };
                else if (cB4.test(z)) {
                    X = !0;
                    var $ = {
                        comment: A.slice(I.index + F + 1)
                    };
                    if (H.length) return [H, $];
                    return [$]
                } else if (z === G) V = !0;
                else if (z === Hq1) H += E();
                else H += z
            }
            if (D) return {
                op: "glob",
                pattern: H
            };
            return H
        }).reduce(function(I, W) {
            return typeof W > "u" ? I : I.concat(W)
        }, [])
    }
    mBQ.exports = function(Q, B, G) {
        var Z = oB4(Q, B, G);
        if (typeof B !== "function") return Z;
        return Z.reduce(function(Y, J) {
            if (typeof J === "object") return Y.concat(J);
            var X = J.split(RegExp("(" + $e + ".*?" + $e + ")", "g"));
            if (X.length === 1) return Y.concat(X[0]);
            return Y.concat(X.filter(Boolean).map(function(I) {
                if (iB4.test(I)) return JSON.parse(I.split($e)[1]);
                return I
            }))
        }, [])
    }
});
