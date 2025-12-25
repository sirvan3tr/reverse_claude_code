var ux2 = U((Qh5, gx2) => {
    var QX1 = LHA(),
        NyA = OHA(),
        wf5 = aJ1(),
        jx2 = Object.prototype.toString,
        Tx2 = Object.prototype.hasOwnProperty,
        AF0 = 65279,
        qf5 = 9,
        UyA = 10,
        Nf5 = 13,
        Lf5 = 32,
        Of5 = 33,
        Mf5 = 34,
        rD0 = 35,
        Rf5 = 37,
        _f5 = 38,
        jf5 = 39,
        Tf5 = 42,
        Px2 = 44,
        Pf5 = 45,
        eJ1 = 58,
        Sf5 = 61,
        xf5 = 62,
        yf5 = 63,
        vf5 = 64,
        Sx2 = 91,
        xx2 = 93,
        kf5 = 96,
        yx2 = 123,
        bf5 = 124,
        vx2 = 125,
        Lz = {};
    Lz[0] = "\\0";
    Lz[7] = "\\a";
    Lz[8] = "\\b";
    Lz[9] = "\\t";
    Lz[10] = "\\n";
    Lz[11] = "\\v";
    Lz[12] = "\\f";
    Lz[13] = "\\r";
    Lz[27] = "\\e";
    Lz[34] = "\\\"";
    Lz[92] = "\\\\";
    Lz[133] = "\\N";
    Lz[160] = "\\_";
    Lz[8232] = "\\L";
    Lz[8233] = "\\P";
    var ff5 = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"],
        hf5 = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;

    function gf5(A, Q) {
        var B, G, Z, Y, J, X, I;
        if (Q === null) return {};
        B = {}, G = Object.keys(Q);
        for (Z = 0, Y = G.length; Z < Y; Z += 1) {
            if (J = G[Z], X = String(Q[J]), J.slice(0, 2) === "!!") J = "tag:yaml.org,2002:" + J.slice(2);
            if (I = A.compiledTypeMap.fallback[J], I && Tx2.call(I.styleAliases, X)) X = I.styleAliases[X];
            B[J] = X
        }
        return B
    }

    function uf5(A) {
        var Q, B, G;
        if (Q = A.toString(16).toUpperCase(), A <= 255) B = "x", G = 2;
        else if (A <= 65535) B = "u", G = 4;
        else if (A <= 4294967295) B = "U", G = 8;
        else throw new NyA("code point within a string may not be greater than 0xFFFFFFFF");
        return "\\" + B + QX1.repeat("0", G - Q.length) + Q
    }
    var mf5 = 1,
        wyA = 2;

    function df5(A) {
        this.schema = A.schema || wf5, this.indent = Math.max(1, A.indent || 2), this.noArrayIndent = A.noArrayIndent || !1, this.skipInvalid = A.skipInvalid || !1, this.flowLevel = QX1.isNothing(A.flowLevel) ? -1 : A.flowLevel, this.styleMap = gf5(this.schema, A.styles || null), this.sortKeys = A.sortKeys || !1, this.lineWidth = A.lineWidth || 80, this.noRefs = A.noRefs || !1, this.noCompatMode = A.noCompatMode || !1, this.condenseFlow = A.condenseFlow || !1, this.quotingType = A.quotingType === '"' ? wyA : mf5, this.forceQuotes = A.forceQuotes || !1, this.replacer = typeof A.replacer === "function" ? A.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null
    }

    function wx2(A, Q) {
        var B = QX1.repeat(" ", Q),
            G = 0,
            Z = -1,
            Y = "",
            J, X = A.length;
        while (G < X) {
            if (Z = A.indexOf(`
`, G), Z === -1) J = A.slice(G), G = X;
            else J = A.slice(G, Z + 1), G = Z + 1;
            if (J.length && J !== `
`) Y += B;
            Y += J
        }
        return Y
    }

    function sD0(A, Q) {
        return `
` + QX1.repeat(" ", A.indent * Q)
    }

    function pf5(A, Q) {
        var B, G, Z;
        for (B = 0, G = A.implicitTypes.length; B < G; B += 1)
            if (Z = A.implicitTypes[B], Z.resolve(Q)) return !0;
        return !1
    }

    function AX1(A) {
        return A === Lf5 || A === qf5
    }

    function qyA(A) {
        return 32 <= A && A <= 126 || 161 <= A && A <= 55295 && A !== 8232 && A !== 8233 || 57344 <= A && A <= 65533 && A !== AF0 || 65536 <= A && A <= 1114111
    }

    function qx2(A) {
        return qyA(A) && A !== AF0 && A !== Nf5 && A !== UyA
    }

    function Nx2(A, Q, B) {
        var G = qx2(A),
            Z = G && !AX1(A);
        return (B ? G : G && A !== Px2 && A !== Sx2 && A !== xx2 && A !== yx2 && A !== vx2) && A !== rD0 && !(Q === eJ1 && !Z) || qx2(Q) && !AX1(Q) && A === rD0 || Q === eJ1 && Z
    }

    function cf5(A) {
        return qyA(A) && A !== AF0 && !AX1(A) && A !== Pf5 && A !== yf5 && A !== eJ1 && A !== Px2 && A !== Sx2 && A !== xx2 && A !== yx2 && A !== vx2 && A !== rD0 && A !== _f5 && A !== Tf5 && A !== Of5 && A !== bf5 && A !== Sf5 && A !== xf5 && A !== jf5 && A !== Mf5 && A !== Rf5 && A !== vf5 && A !== kf5
    }

    function lf5(A) {
        return !AX1(A) && A !== eJ1
    }

    function $yA(A, Q) {
        var B = A.charCodeAt(Q),
            G;
        if (B >= 55296 && B <= 56319 && Q + 1 < A.length) {
            if (G = A.charCodeAt(Q + 1), G >= 56320 && G <= 57343) return (B - 55296) * 1024 + G - 56320 + 65536
        }
        return B
    }

    function kx2(A) {
        var Q = /^\n* /;
        return Q.test(A)
    }
    var bx2 = 1,
        tD0 = 2,
        fx2 = 3,
        hx2 = 4,
        jHA = 5;

    function if5(A, Q, B, G, Z, Y, J, X) {
        var I, W = 0,
            K = null,
            V = !1,
            H = !1,
            D = G !== -1,
            F = -1,
            E = cf5($yA(A, 0)) && lf5($yA(A, A.length - 1));
        if (Q || J)
            for (I = 0; I < A.length; W >= 65536 ? I += 2 : I++) {
                if (W = $yA(A, I), !qyA(W)) return jHA;
                E = E && Nx2(W, K, X), K = W
            } else {
                for (I = 0; I < A.length; W >= 65536 ? I += 2 : I++) {
                    if (W = $yA(A, I), W === UyA) {
                        if (V = !0, D) H = H || I - F - 1 > G && A[F + 1] !== " ", F = I
                    } else if (!qyA(W)) return jHA;
                    E = E && Nx2(W, K, X), K = W
                }
                H = H || D && (I - F - 1 > G && A[F + 1] !== " ")
            }
        if (!V && !H) {
            if (E && !J && !Z(A)) return bx2;
            return Y === wyA ? jHA : tD0
        }
        if (B > 9 && kx2(A)) return jHA;
        if (!J) return H ? hx2 : fx2;
        return Y === wyA ? jHA : tD0
    }

    function nf5(A, Q, B, G, Z) {
        A.dump = function() {
            if (Q.length === 0) return A.quotingType === wyA ? '""' : "''";
            if (!A.noCompatMode) {
                if (ff5.indexOf(Q) !== -1 || hf5.test(Q)) return A.quotingType === wyA ? '"' + Q + '"' : "'" + Q + "'"
            }
            var Y = A.indent * Math.max(1, B),
                J = A.lineWidth === -1 ? -1 : Math.max(Math.min(A.lineWidth, 40), A.lineWidth - Y),
                X = G || A.flowLevel > -1 && B >= A.flowLevel;

            function I(W) {
                return pf5(A, W)
            }
            switch (if5(Q, X, A.indent, J, I, A.quotingType, A.forceQuotes && !G, Z)) {
                case bx2:
                    return Q;
                case tD0:
                    return "'" + Q.replace(/'/g, "''") + "'";
                case fx2:
                    return "|" + Lx2(Q, A.indent) + Ox2(wx2(Q, Y));
                case hx2:
                    return ">" + Lx2(Q, A.indent) + Ox2(wx2(af5(Q, J), Y));
                case jHA:
                    return '"' + of5(Q, J) + '"';
                default:
                    throw new NyA("impossible error: invalid scalar style")
            }
        }()
    }

    function Lx2(A, Q) {
        var B = kx2(A) ? String(Q) : "",
            G = A[A.length - 1] === `
`,
            Z = G && (A[A.length - 2] === `
` || A === `
`),
            Y = Z ? "+" : G ? "" : "-";
        return B + Y + `
`
    }

    function Ox2(A) {
        return A[A.length - 1] === `
` ? A.slice(0, -1) : A
    }

    function af5(A, Q) {
        var B = /(\n+)([^\n]*)/g,
            G = function() {
                var W = A.indexOf(`
`);
                return W = W !== -1 ? W : A.length, B.lastIndex = W, Mx2(A.slice(0, W), Q)
            }(),
            Z = A[0] === `
` || A[0] === " ",
            Y, J;
        while (J = B.exec(A)) {
            var X = J[1],
                I = J[2];
            Y = I[0] === " ", G += X + (!Z && !Y && I !== "" ? `
` : "") + Mx2(I, Q), Z = Y
        }
        return G
    }

    function Mx2(A, Q) {
        if (A === "" || A[0] === " ") return A;
        var B = / [^ ]/g,
            G, Z = 0,
            Y, J = 0,
            X = 0,
            I = "";
        while (G = B.exec(A)) {
            if (X = G.index, X - Z > Q) Y = J > Z ? J : X, I += `
` + A.slice(Z, Y), Z = Y + 1;
            J = X
        }
        if (I += `
`, A.length - Z > Q && J > Z) I += A.slice(Z, J) + `
` + A.slice(J + 1);
        else I += A.slice(Z);
        return I.slice(1)
    }

    function of5(A) {
        var Q = "",
            B = 0,
            G;
        for (var Z = 0; Z < A.length; B >= 65536 ? Z += 2 : Z++)
            if (B = $yA(A, Z), G = Lz[B], !G && qyA(B)) {
                if (Q += A[Z], B >= 65536) Q += A[Z + 1]
            } else Q += G || uf5(B);
        return Q
    }

    function rf5(A, Q, B) {
        var G = "",
            Z = A.tag,
            Y, J, X;
        for (Y = 0, J = B.length; Y < J; Y += 1) {
            if (X = B[Y], A.replacer) X = A.replacer.call(B, String(Y), X);
            if (Dd(A, Q, X, !1, !1) || typeof X > "u" && Dd(A, Q, null, !1, !1)) {
                if (G !== "") G += "," + (!A.condenseFlow ? " " : "");
                G += A.dump
            }
        }
        A.tag = Z, A.dump = "[" + G + "]"
    }

    function Rx2(A, Q, B, G) {
        var Z = "",
            Y = A.tag,
            J, X, I;
        for (J = 0, X = B.length; J < X; J += 1) {
            if (I = B[J], A.replacer) I = A.replacer.call(B, String(J), I);
            if (Dd(A, Q + 1, I, !0, !0, !1, !0) || typeof I > "u" && Dd(A, Q + 1, null, !0, !0, !1, !0)) {
                if (!G || Z !== "") Z += sD0(A, Q);
                if (A.dump && UyA === A.dump.charCodeAt(0)) Z += "-";
                else Z += "- ";
                Z += A.dump
            }
        }
        A.tag = Y, A.dump = Z || "[]"
    }

    function sf5(A, Q, B) {
        var G = "",
            Z = A.tag,
            Y = Object.keys(B),
            J, X, I, W, K;
        for (J = 0, X = Y.length; J < X; J += 1) {
            if (K = "", G !== "") K += ", ";
            if (A.condenseFlow) K += '"';
            if (I = Y[J], W = B[I], A.replacer) W = A.replacer.call(B, I, W);
            if (!Dd(A, Q, I, !1, !1)) continue;
            if (A.dump.length > 1024) K += "? ";
            if (K += A.dump + (A.condenseFlow ? '"' : "") + ":" + (A.condenseFlow ? "" : " "), !Dd(A, Q, W, !1, !1)) continue;
            K += A.dump, G += K
        }
        A.tag = Z, A.dump = "{" + G + "}"
    }

    function tf5(A, Q, B, G) {
        var Z = "",
            Y = A.tag,
            J = Object.keys(B),
            X, I, W, K, V, H;
        if (A.sortKeys === !0) J.sort();
        else if (typeof A.sortKeys === "function") J.sort(A.sortKeys);
        else if (A.sortKeys) throw new NyA("sortKeys must be a boolean or a function");
        for (X = 0, I = J.length; X < I; X += 1) {
            if (H = "", !G || Z !== "") H += sD0(A, Q);
            if (W = J[X], K = B[W], A.replacer) K = A.replacer.call(B, W, K);
            if (!Dd(A, Q + 1, W, !0, !0, !0)) continue;
            if (V = A.tag !== null && A.tag !== "?" || A.dump && A.dump.length > 1024, V)
                if (A.dump && UyA === A.dump.charCodeAt(0)) H += "?";
                else H += "? ";
            if (H += A.dump, V) H += sD0(A, Q);
            if (!Dd(A, Q + 1, K, !0, V)) continue;
            if (A.dump && UyA === A.dump.charCodeAt(0)) H += ":";
            else H += ": ";
            H += A.dump, Z += H
        }
        A.tag = Y, A.dump = Z || "{}"
    }

    function _x2(A, Q, B) {
        var G, Z, Y, J, X, I;
        Z = B ? A.explicitTypes : A.implicitTypes;
        for (Y = 0, J = Z.length; Y < J; Y += 1)
            if (X = Z[Y], (X.instanceOf || X.predicate) && (!X.instanceOf || typeof Q === "object" && Q instanceof X.instanceOf) && (!X.predicate || X.predicate(Q))) {
                if (B)
                    if (X.multi && X.representName) A.tag = X.representName(Q);
                    else A.tag = X.tag;
                else A.tag = "?";
                if (X.represent) {
                    if (I = A.styleMap[X.tag] || X.defaultStyle, jx2.call(X.represent) === "[object Function]") G = X.represent(Q, I);
                    else if (Tx2.call(X.represent, I)) G = X.represent[I](Q, I);
                    else throw new NyA("!<" + X.tag + '> tag resolver accepts not "' + I + '" style');
                    A.dump = G
                }
                return !0
            } return !1
    }

    function Dd(A, Q, B, G, Z, Y, J) {
        if (A.tag = null, A.dump = B, !_x2(A, B, !1)) _x2(A, B, !0);
        var X = jx2.call(A.dump),
            I = G,
            W;
        if (G) G = A.flowLevel < 0 || A.flowLevel > Q;
        var K = X === "[object Object]" || X === "[object Array]",
            V, H;
        if (K) V = A.duplicates.indexOf(B), H = V !== -1;
        if (A.tag !== null && A.tag !== "?" || H || A.indent !== 2 && Q > 0) Z = !1;
        if (H && A.usedDuplicates[V]) A.dump = "*ref_" + V;
        else {
            if (K && H && !A.usedDuplicates[V]) A.usedDuplicates[V] = !0;
            if (X === "[object Object]") {
                if (G && Object.keys(A.dump).length !== 0) {
                    if (tf5(A, Q, A.dump, Z), H) A.dump = "&ref_" + V + A.dump
                } else if (sf5(A, Q, A.dump), H) A.dump = "&ref_" + V + " " + A.dump
            } else if (X === "[object Array]") {
                if (G && A.dump.length !== 0) {
                    if (A.noArrayIndent && !J && Q > 0) Rx2(A, Q - 1, A.dump, Z);
                    else Rx2(A, Q, A.dump, Z);
                    if (H) A.dump = "&ref_" + V + A.dump
                } else if (rf5(A, Q, A.dump), H) A.dump = "&ref_" + V + " " + A.dump
            } else if (X === "[object String]") {
                if (A.tag !== "?") nf5(A, A.dump, Q, Y, I)
            } else if (X === "[object Undefined]") return !1;
            else {
                if (A.skipInvalid) return !1;
                throw new NyA("unacceptable kind of an object to dump " + X)
            }
            if (A.tag !== null && A.tag !== "?") {
                if (W = encodeURI(A.tag[0] === "!" ? A.tag.slice(1) : A.tag).replace(/!/g, "%21"), A.tag[0] === "!") W = "!" + W;
                else if (W.slice(0, 18) === "tag:yaml.org,2002:") W = "!!" + W.slice(18);
                else W = "!<" + W + ">";
                A.dump = W + " " + A.dump
            }
        }
        return !0
    }

    function ef5(A, Q) {
        var B = [],
            G = [],
            Z, Y;
        eD0(A, B, G);
        for (Z = 0, Y = G.length; Z < Y; Z += 1) Q.duplicates.push(B[G[Z]]);
        Q.usedDuplicates = Array(Y)
    }

    function eD0(A, Q, B) {
        var G, Z, Y;
        if (A !== null && typeof A === "object")
            if (Z = Q.indexOf(A), Z !== -1) {
                if (B.indexOf(Z) === -1) B.push(Z)
            } else if (Q.push(A), Array.isArray(A))
            for (Z = 0, Y = A.length; Z < Y; Z += 1) eD0(A[Z], Q, B);
        else {
            G = Object.keys(A);
            for (Z = 0, Y = G.length; Z < Y; Z += 1) eD0(A[G[Z]], Q, B)
        }
    }

    function Ah5(A, Q) {
        Q = Q || {};
        var B = new df5(Q);
        if (!B.noRefs) ef5(A, B);
        var G = A;
        if (B.replacer) G = B.replacer.call({
            "": G
        }, "", G);
        if (Dd(B, 0, G, !0, !0)) return B.dump + `
`;
        return ""
    }
    Qh5.dump = Ah5
});
