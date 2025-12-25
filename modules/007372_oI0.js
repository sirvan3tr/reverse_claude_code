var oI0 = U((vCZ, uz2) => {
    uz2.exports = gz2;
    var aI0 = /[\s{}=;:[\],'"()<>]/g,
        Ww5 = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g,
        Kw5 = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g,
        Vw5 = /^ *[*/]+ */,
        Hw5 = /^\s*\*?\/*/,
        Dw5 = /\n/g,
        Fw5 = /\s/,
        Ew5 = /\\(.?)/g,
        zw5 = {
            "0": "\x00",
            r: "\r",
            n: `
`,
            t: "\t"
        };

    function hz2(A) {
        return A.replace(Ew5, function(Q, B) {
            switch (B) {
                case "\\":
                case "":
                    return B;
                default:
                    return zw5[B] || ""
            }
        })
    }
    gz2.unescape = hz2;

    function gz2(A, Q) {
        A = A.toString();
        var B = 0,
            G = A.length,
            Z = 1,
            Y = 0,
            J = {},
            X = [],
            I = null;

        function W(M) {
            return Error("illegal " + M + " (line " + Z + ")")
        }

        function K() {
            var M = I === "'" ? Kw5 : Ww5;
            M.lastIndex = B - 1;
            var R = M.exec(A);
            if (!R) throw W("string");
            return B = M.lastIndex, z(I), I = null, hz2(R[1])
        }

        function V(M) {
            return A.charAt(M)
        }

        function H(M, R, j) {
            var P = {
                    type: A.charAt(M++),
                    lineEmpty: !1,
                    leading: j
                },
                b;
            if (Q) b = 2;
            else b = 3;
            var S = M - b,
                u;
            do
                if (--S < 0 || (u = A.charAt(S)) === `
`) {
                    P.lineEmpty = !0;
                    break
                } while (u === " " || u === "\t");
            var g = A.substring(M, R).split(Dw5);
            for (var s = 0; s < g.length; ++s) g[s] = g[s].replace(Q ? Hw5 : Vw5, "").trim();
            P.text = g.join(`
`).trim(), J[Z] = P, Y = Z
        }

        function D(M) {
            var R = F(M),
                j = A.substring(M, R),
                P = /^\s*\/\//.test(j);
            return P
        }

        function F(M) {
            var R = M;
            while (R < G && V(R) !== `
`) R++;
            return R
        }

        function E() {
            if (X.length > 0) return X.shift();
            if (I) return K();
            var M, R, j, P, b, S = B === 0;
            do {
                if (B === G) return null;
                M = !1;
                while (Fw5.test(j = V(B))) {
                    if (j === `
`) S = !0, ++Z;
                    if (++B === G) return null
                }
                if (V(B) === "/") {
                    if (++B === G) throw W("comment");
                    if (V(B) === "/")
                        if (!Q) {
                            b = V(P = B + 1) === "/";
                            while (V(++B) !== `
`)
                                if (B === G) return null;
                            if (++B, b) H(P, B - 1, S), S = !0;
                            ++Z, M = !0
                        } else {
                            if (P = B, b = !1, D(B - 1)) {
                                b = !0;
                                do {
                                    if (B = F(B), B === G) break;
                                    if (B++, !S) break
                                } while (D(B))
                            } else B = Math.min(G, F(B) + 1);
                            if (b) H(P, B, S), S = !0;
                            Z++, M = !0
                        }
                    else if ((j = V(B)) === "*") {
                        P = B + 1, b = Q || V(P) === "*";
                        do {
                            if (j === `
`) ++Z;
                            if (++B === G) throw W("comment");
                            R = j, j = V(B)
                        } while (R !== "*" || j !== "/");
                        if (++B, b) H(P, B - 2, S), S = !0;
                        M = !0
                    } else return "/"
                }
            } while (M);
            var u = B;
            aI0.lastIndex = 0;
            var g = aI0.test(V(u++));
            if (!g)
                while (u < G && !aI0.test(V(u))) ++u;
            var s = A.substring(B, B = u);
            if (s === '"' || s === "'") I = s;
            return s
        }

        function z(M) {
            X.push(M)
        }

        function $() {
            if (!X.length) {
                var M = E();
                if (M === null) return null;
                z(M)
            }
            return X[0]
        }

        function L(M, R) {
            var j = $(),
                P = j === M;
            if (P) return E(), !0;
            if (!R) throw W("token '" + j + "', '" + M + "' expected");
            return !1
        }

        function N(M) {
            var R = null,
                j;
            if (M === void 0) {
                if (j = J[Z - 1], delete J[Z - 1], j && (Q || j.type === "*" || j.lineEmpty)) R = j.leading ? j.text : null
            } else {
                if (Y < M) $();
                if (j = J[M], delete J[M], j && !j.lineEmpty && (Q || j.type === "/")) R = j.leading ? null : j.text
            }
            return R
        }
        return Object.defineProperty({
            next: E,
            peek: $,
            push: z,
            skip: L,
            cmnt: N
        }, "line", {
            get: function() {
                return Z
            }
        })
    }
});
