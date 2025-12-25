var Ux2 = U((Cf5, oD0) => {
    var x9A = LHA(),
        Kx2 = OHA(),
        ab5 = vS2(),
        ob5 = aJ1(),
        _r = Object.prototype.hasOwnProperty,
        oJ1 = 1,
        Vx2 = 2,
        Hx2 = 3,
        rJ1 = 4,
        iD0 = 1,
        rb5 = 2,
        Zx2 = 3,
        sb5 = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
        tb5 = /[\x85\u2028\u2029]/,
        eb5 = /[,\[\]\{\}]/,
        Dx2 = /^(?:!|!!|![a-z\-]+!)$/i,
        Fx2 = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;

    function Yx2(A) {
        return Object.prototype.toString.call(A)
    }

    function Vb(A) {
        return A === 10 || A === 13
    }

    function y9A(A) {
        return A === 9 || A === 32
    }

    function tw(A) {
        return A === 9 || A === 32 || A === 10 || A === 13
    }

    function MHA(A) {
        return A === 44 || A === 91 || A === 93 || A === 123 || A === 125
    }

    function Af5(A) {
        var Q;
        if (48 <= A && A <= 57) return A - 48;
        if (Q = A | 32, 97 <= Q && Q <= 102) return Q - 97 + 10;
        return -1
    }

    function Qf5(A) {
        if (A === 120) return 2;
        if (A === 117) return 4;
        if (A === 85) return 8;
        return 0
    }

    function Bf5(A) {
        if (48 <= A && A <= 57) return A - 48;
        return -1
    }

    function Jx2(A) {
        return A === 48 ? "\x00" : A === 97 ? "\x07" : A === 98 ? "\b" : A === 116 ? "\t" : A === 9 ? "\t" : A === 110 ? `
` : A === 118 ? "\v" : A === 102 ? "\f" : A === 114 ? "\r" : A === 101 ? "\x1B" : A === 32 ? " " : A === 34 ? '"' : A === 47 ? "/" : A === 92 ? "\\" : A === 78 ? "" : A === 95 ? " " : A === 76 ? "\u2028" : A === 80 ? "\u2029" : ""
    }

    function Gf5(A) {
        if (A <= 65535) return String.fromCharCode(A);
        return String.fromCharCode((A - 65536 >> 10) + 55296, (A - 65536 & 1023) + 56320)
    }
    var Ex2 = Array(256),
        zx2 = Array(256);
    for (Mr = 0; Mr < 256; Mr++) Ex2[Mr] = Jx2(Mr) ? 1 : 0, zx2[Mr] = Jx2(Mr);
    var Mr;

    function Zf5(A, Q) {
        this.input = A, this.filename = Q.filename || null, this.schema = Q.schema || ob5, this.onWarning = Q.onWarning || null, this.legacy = Q.legacy || !1, this.json = Q.json || !1, this.listener = Q.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = A.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.firstTabInLine = -1, this.documents = []
    }

    function Cx2(A, Q) {
        var B = {
            name: A.filename,
            buffer: A.input.slice(0, -1),
            position: A.position,
            line: A.line,
            column: A.position - A.lineStart
        };
        return B.snippet = ab5(B), new Kx2(Q, B)
    }

    function d9(A, Q) {
        throw Cx2(A, Q)
    }

    function sJ1(A, Q) {
        if (A.onWarning) A.onWarning.call(null, Cx2(A, Q))
    }
    var Xx2 = {
        YAML: function(Q, B, G) {
            var Z, Y, J;
            if (Q.version !== null) d9(Q, "duplication of %YAML directive");
            if (G.length !== 1) d9(Q, "YAML directive accepts exactly one argument");
            if (Z = /^([0-9]+)\.([0-9]+)$/.exec(G[0]), Z === null) d9(Q, "ill-formed argument of the YAML directive");
            if (Y = parseInt(Z[1], 10), J = parseInt(Z[2], 10), Y !== 1) d9(Q, "unacceptable YAML version of the document");
            if (Q.version = G[0], Q.checkLineBreaks = J < 2, J !== 1 && J !== 2) sJ1(Q, "unsupported YAML version of the document")
        },
        TAG: function(Q, B, G) {
            var Z, Y;
            if (G.length !== 2) d9(Q, "TAG directive accepts exactly two arguments");
            if (Z = G[0], Y = G[1], !Dx2.test(Z)) d9(Q, "ill-formed tag handle (first argument) of the TAG directive");
            if (_r.call(Q.tagMap, Z)) d9(Q, 'there is a previously declared suffix for "' + Z + '" tag handle');
            if (!Fx2.test(Y)) d9(Q, "ill-formed tag prefix (second argument) of the TAG directive");
            try {
                Y = decodeURIComponent(Y)
            } catch (J) {
                d9(Q, "tag prefix is malformed: " + Y)
            }
            Q.tagMap[Z] = Y
        }
    };

    function Rr(A, Q, B, G) {
        var Z, Y, J, X;
        if (Q < B) {
            if (X = A.input.slice(Q, B), G) {
                for (Z = 0, Y = X.length; Z < Y; Z += 1)
                    if (J = X.charCodeAt(Z), !(J === 9 || 32 <= J && J <= 1114111)) d9(A, "expected valid JSON character")
            } else if (sb5.test(X)) d9(A, "the stream contains non-printable characters");
            A.result += X
        }
    }

    function Ix2(A, Q, B, G) {
        var Z, Y, J, X;
        if (!x9A.isObject(B)) d9(A, "cannot merge mappings; the provided source object is unacceptable");
        Z = Object.keys(B);
        for (J = 0, X = Z.length; J < X; J += 1)
            if (Y = Z[J], !_r.call(Q, Y)) Q[Y] = B[Y], G[Y] = !0
    }

    function RHA(A, Q, B, G, Z, Y, J, X, I) {
        var W, K;
        if (Array.isArray(Z)) {
            Z = Array.prototype.slice.call(Z);
            for (W = 0, K = Z.length; W < K; W += 1) {
                if (Array.isArray(Z[W])) d9(A, "nested arrays are not supported inside keys");
                if (typeof Z === "object" && Yx2(Z[W]) === "[object Object]") Z[W] = "[object Object]"
            }
        }
        if (typeof Z === "object" && Yx2(Z) === "[object Object]") Z = "[object Object]";
        if (Z = String(Z), Q === null) Q = {};
        if (G === "tag:yaml.org,2002:merge")
            if (Array.isArray(Y))
                for (W = 0, K = Y.length; W < K; W += 1) Ix2(A, Q, Y[W], B);
            else Ix2(A, Q, Y, B);
        else {
            if (!A.json && !_r.call(B, Z) && _r.call(Q, Z)) A.line = J || A.line, A.lineStart = X || A.lineStart, A.position = I || A.position, d9(A, "duplicated mapping key");
            if (Z === "__proto__") Object.defineProperty(Q, Z, {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: Y
            });
            else Q[Z] = Y;
            delete B[Z]
        }
        return Q
    }

    function nD0(A) {
        var Q = A.input.charCodeAt(A.position);
        if (Q === 10) A.position++;
        else if (Q === 13) {
            if (A.position++, A.input.charCodeAt(A.position) === 10) A.position++
        } else d9(A, "a line break is expected");
        A.line += 1, A.lineStart = A.position, A.firstTabInLine = -1
    }

    function cK(A, Q, B) {
        var G = 0,
            Z = A.input.charCodeAt(A.position);
        while (Z !== 0) {
            while (y9A(Z)) {
                if (Z === 9 && A.firstTabInLine === -1) A.firstTabInLine = A.position;
                Z = A.input.charCodeAt(++A.position)
            }
            if (Q && Z === 35)
                do Z = A.input.charCodeAt(++A.position); while (Z !== 10 && Z !== 13 && Z !== 0);
            if (Vb(Z)) {
                nD0(A), Z = A.input.charCodeAt(A.position), G++, A.lineIndent = 0;
                while (Z === 32) A.lineIndent++, Z = A.input.charCodeAt(++A.position)
            } else break
        }
        if (B !== -1 && G !== 0 && A.lineIndent < B) sJ1(A, "deficient indentation");
        return G
    }

    function tJ1(A) {
        var Q = A.position,
            B;
        if (B = A.input.charCodeAt(Q), (B === 45 || B === 46) && B === A.input.charCodeAt(Q + 1) && B === A.input.charCodeAt(Q + 2)) {
            if (Q += 3, B = A.input.charCodeAt(Q), B === 0 || tw(B)) return !0
        }
        return !1
    }

    function aD0(A, Q) {
        if (Q === 1) A.result += " ";
        else if (Q > 1) A.result += x9A.repeat(`
`, Q - 1)
    }

    function Yf5(A, Q, B) {
        var G, Z, Y, J, X, I, W, K, V = A.kind,
            H = A.result,
            D;
        if (D = A.input.charCodeAt(A.position), tw(D) || MHA(D) || D === 35 || D === 38 || D === 42 || D === 33 || D === 124 || D === 62 || D === 39 || D === 34 || D === 37 || D === 64 || D === 96) return !1;
        if (D === 63 || D === 45) {
            if (Z = A.input.charCodeAt(A.position + 1), tw(Z) || B && MHA(Z)) return !1
        }
        A.kind = "scalar", A.result = "", Y = J = A.position, X = !1;
        while (D !== 0) {
            if (D === 58) {
                if (Z = A.input.charCodeAt(A.position + 1), tw(Z) || B && MHA(Z)) break
            } else if (D === 35) {
                if (G = A.input.charCodeAt(A.position - 1), tw(G)) break
            } else if (A.position === A.lineStart && tJ1(A) || B && MHA(D)) break;
            else if (Vb(D))
                if (I = A.line, W = A.lineStart, K = A.lineIndent, cK(A, !1, -1), A.lineIndent >= Q) {
                    X = !0, D = A.input.charCodeAt(A.position);
                    continue
                } else {
                    A.position = J, A.line = I, A.lineStart = W, A.lineIndent = K;
                    break
                } if (X) Rr(A, Y, J, !1), aD0(A, A.line - I), Y = J = A.position, X = !1;
            if (!y9A(D)) J = A.position + 1;
            D = A.input.charCodeAt(++A.position)
        }
        if (Rr(A, Y, J, !1), A.result) return !0;
        return A.kind = V, A.result = H, !1
    }

    function Jf5(A, Q) {
        var B, G, Z;
        if (B = A.input.charCodeAt(A.position), B !== 39) return !1;
        A.kind = "scalar", A.result = "", A.position++, G = Z = A.position;
        while ((B = A.input.charCodeAt(A.position)) !== 0)
            if (B === 39)
                if (Rr(A, G, A.position, !0), B = A.input.charCodeAt(++A.position), B === 39) G = A.position, A.position++, Z = A.position;
                else return !0;
        else if (Vb(B)) Rr(A, G, Z, !0), aD0(A, cK(A, !1, Q)), G = Z = A.position;
        else if (A.position === A.lineStart && tJ1(A)) d9(A, "unexpected end of the document within a single quoted scalar");
        else A.position++, Z = A.position;
        d9(A, "unexpected end of the stream within a single quoted scalar")
    }

    function Xf5(A, Q) {
        var B, G, Z, Y, J, X;
        if (X = A.input.charCodeAt(A.position), X !== 34) return !1;
        A.kind = "scalar", A.result = "", A.position++, B = G = A.position;
        while ((X = A.input.charCodeAt(A.position)) !== 0)
            if (X === 34) return Rr(A, B, A.position, !0), A.position++, !0;
            else if (X === 92) {
            if (Rr(A, B, A.position, !0), X = A.input.charCodeAt(++A.position), Vb(X)) cK(A, !1, Q);
            else if (X < 256 && Ex2[X]) A.result += zx2[X], A.position++;
            else if ((J = Qf5(X)) > 0) {
                Z = J, Y = 0;
                for (; Z > 0; Z--)
                    if (X = A.input.charCodeAt(++A.position), (J = Af5(X)) >= 0) Y = (Y << 4) + J;
                    else d9(A, "expected hexadecimal character");
                A.result += Gf5(Y), A.position++
            } else d9(A, "unknown escape sequence");
            B = G = A.position
        } else if (Vb(X)) Rr(A, B, G, !0), aD0(A, cK(A, !1, Q)), B = G = A.position;
        else if (A.position === A.lineStart && tJ1(A)) d9(A, "unexpected end of the document within a double quoted scalar");
        else A.position++, G = A.position;
        d9(A, "unexpected end of the stream within a double quoted scalar")
    }

    function If5(A, Q) {
        var B = !0,
            G, Z, Y, J = A.tag,
            X, I = A.anchor,
            W, K, V, H, D, F = Object.create(null),
            E, z, $, L;
        if (L = A.input.charCodeAt(A.position), L === 91) K = 93, D = !1, X = [];
        else if (L === 123) K = 125, D = !0, X = {};
        else return !1;
        if (A.anchor !== null) A.anchorMap[A.anchor] = X;
        L = A.input.charCodeAt(++A.position);
        while (L !== 0) {
            if (cK(A, !0, Q), L = A.input.charCodeAt(A.position), L === K) return A.position++, A.tag = J, A.anchor = I, A.kind = D ? "mapping" : "sequence", A.result = X, !0;
            else if (!B) d9(A, "missed comma between flow collection entries");
            else if (L === 44) d9(A, "expected the node content, but found ','");
            if (z = E = $ = null, V = H = !1, L === 63) {
                if (W = A.input.charCodeAt(A.position + 1), tw(W)) V = H = !0, A.position++, cK(A, !0, Q)
            }
            if (G = A.line, Z = A.lineStart, Y = A.position, _HA(A, Q, oJ1, !1, !0), z = A.tag, E = A.result, cK(A, !0, Q), L = A.input.charCodeAt(A.position), (H || A.line === G) && L === 58) V = !0, L = A.input.charCodeAt(++A.position), cK(A, !0, Q), _HA(A, Q, oJ1, !1, !0), $ = A.result;
            if (D) RHA(A, X, F, z, E, $, G, Z, Y);
            else if (V) X.push(RHA(A, null, F, z, E, $, G, Z, Y));
            else X.push(E);
            if (cK(A, !0, Q), L = A.input.charCodeAt(A.position), L === 44) B = !0, L = A.input.charCodeAt(++A.position);
            else B = !1
        }
        d9(A, "unexpected end of the stream within a flow collection")
    }

    function Wf5(A, Q) {
        var B, G, Z = iD0,
            Y = !1,
            J = !1,
            X = Q,
            I = 0,
            W = !1,
            K, V;
        if (V = A.input.charCodeAt(A.position), V === 124) G = !1;
        else if (V === 62) G = !0;
        else return !1;
        A.kind = "scalar", A.result = "";
        while (V !== 0)
            if (V = A.input.charCodeAt(++A.position), V === 43 || V === 45)
                if (iD0 === Z) Z = V === 43 ? Zx2 : rb5;
                else d9(A, "repeat of a chomping mode identifier");
        else if ((K = Bf5(V)) >= 0)
            if (K === 0) d9(A, "bad explicit indentation width of a block scalar; it cannot be less than one");
            else if (!J) X = Q + K - 1, J = !0;
        else d9(A, "repeat of an indentation width identifier");
        else break;
        if (y9A(V)) {
            do V = A.input.charCodeAt(++A.position); while (y9A(V));
            if (V === 35)
                do V = A.input.charCodeAt(++A.position); while (!Vb(V) && V !== 0)
        }
        while (V !== 0) {
            nD0(A), A.lineIndent = 0, V = A.input.charCodeAt(A.position);
            while ((!J || A.lineIndent < X) && V === 32) A.lineIndent++, V = A.input.charCodeAt(++A.position);
            if (!J && A.lineIndent > X) X = A.lineIndent;
            if (Vb(V)) {
                I++;
                continue
            }
            if (A.lineIndent < X) {
                if (Z === Zx2) A.result += x9A.repeat(`
`, Y ? 1 + I : I);
                else if (Z === iD0) {
                    if (Y) A.result += `
`
                }
                break
            }
            if (G)
                if (y9A(V)) W = !0, A.result += x9A.repeat(`
`, Y ? 1 + I : I);
                else if (W) W = !1, A.result += x9A.repeat(`
`, I + 1);
            else if (I === 0) {
                if (Y) A.result += " "
            } else A.result += x9A.repeat(`
`, I);
            else A.result += x9A.repeat(`
`, Y ? 1 + I : I);
            Y = !0, J = !0, I = 0, B = A.position;
            while (!Vb(V) && V !== 0) V = A.input.charCodeAt(++A.position);
            Rr(A, B, A.position, !1)
        }
        return !0
    }

    function Wx2(A, Q) {
        var B, G = A.tag,
            Z = A.anchor,
            Y = [],
            J, X = !1,
            I;
        if (A.firstTabInLine !== -1) return !1;
        if (A.anchor !== null) A.anchorMap[A.anchor] = Y;
        I = A.input.charCodeAt(A.position);
        while (I !== 0) {
            if (A.firstTabInLine !== -1) A.position = A.firstTabInLine, d9(A, "tab characters must not be used in indentation");
            if (I !== 45) break;
            if (J = A.input.charCodeAt(A.position + 1), !tw(J)) break;
            if (X = !0, A.position++, cK(A, !0, -1)) {
                if (A.lineIndent <= Q) {
                    Y.push(null), I = A.input.charCodeAt(A.position);
                    continue
                }
            }
            if (B = A.line, _HA(A, Q, Hx2, !1, !0), Y.push(A.result), cK(A, !0, -1), I = A.input.charCodeAt(A.position), (A.line === B || A.lineIndent > Q) && I !== 0) d9(A, "bad indentation of a sequence entry");
            else if (A.lineIndent < Q) break
        }
        if (X) return A.tag = G, A.anchor = Z, A.kind = "sequence", A.result = Y, !0;
        return !1
    }

    function Kf5(A, Q, B) {
        var G, Z, Y, J, X, I, W = A.tag,
            K = A.anchor,
            V = {},
            H = Object.create(null),
            D = null,
            F = null,
            E = null,
            z = !1,
            $ = !1,
            L;
        if (A.firstTabInLine !== -1) return !1;
        if (A.anchor !== null) A.anchorMap[A.anchor] = V;
        L = A.input.charCodeAt(A.position);
        while (L !== 0) {
            if (!z && A.firstTabInLine !== -1) A.position = A.firstTabInLine, d9(A, "tab characters must not be used in indentation");
            if (G = A.input.charCodeAt(A.position + 1), Y = A.line, (L === 63 || L === 58) && tw(G)) {
                if (L === 63) {
                    if (z) RHA(A, V, H, D, F, null, J, X, I), D = F = E = null;
                    $ = !0, z = !0, Z = !0
                } else if (z) z = !1, Z = !0;
                else d9(A, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line");
                A.position += 1, L = G
            } else {
                if (J = A.line, X = A.lineStart, I = A.position, !_HA(A, B, Vx2, !1, !0)) break;
                if (A.line === Y) {
                    L = A.input.charCodeAt(A.position);
                    while (y9A(L)) L = A.input.charCodeAt(++A.position);
                    if (L === 58) {
                        if (L = A.input.charCodeAt(++A.position), !tw(L)) d9(A, "a whitespace character is expected after the key-value separator within a block mapping");
                        if (z) RHA(A, V, H, D, F, null, J, X, I), D = F = E = null;
                        $ = !0, z = !1, Z = !1, D = A.tag, F = A.result
                    } else if ($) d9(A, "can not read an implicit mapping pair; a colon is missed");
                    else return A.tag = W, A.anchor = K, !0
                } else if ($) d9(A, "can not read a block mapping entry; a multiline key may not be an implicit key");
                else return A.tag = W, A.anchor = K, !0
            }
            if (A.line === Y || A.lineIndent > Q) {
                if (z) J = A.line, X = A.lineStart, I = A.position;
                if (_HA(A, Q, rJ1, !0, Z))
                    if (z) F = A.result;
                    else E = A.result;
                if (!z) RHA(A, V, H, D, F, E, J, X, I), D = F = E = null;
                cK(A, !0, -1), L = A.input.charCodeAt(A.position)
            }
            if ((A.line === Y || A.lineIndent > Q) && L !== 0) d9(A, "bad indentation of a mapping entry");
            else if (A.lineIndent < Q) break
        }
        if (z) RHA(A, V, H, D, F, null, J, X, I);
        if ($) A.tag = W, A.anchor = K, A.kind = "mapping", A.result = V;
        return $
    }

    function Vf5(A) {
        var Q, B = !1,
            G = !1,
            Z, Y, J;
        if (J = A.input.charCodeAt(A.position), J !== 33) return !1;
        if (A.tag !== null) d9(A, "duplication of a tag property");
        if (J = A.input.charCodeAt(++A.position), J === 60) B = !0, J = A.input.charCodeAt(++A.position);
        else if (J === 33) G = !0, Z = "!!", J = A.input.charCodeAt(++A.position);
        else Z = "!";
        if (Q = A.position, B) {
            do J = A.input.charCodeAt(++A.position); while (J !== 0 && J !== 62);
            if (A.position < A.length) Y = A.input.slice(Q, A.position), J = A.input.charCodeAt(++A.position);
            else d9(A, "unexpected end of the stream within a verbatim tag")
        } else {
            while (J !== 0 && !tw(J)) {
                if (J === 33)
                    if (!G) {
                        if (Z = A.input.slice(Q - 1, A.position + 1), !Dx2.test(Z)) d9(A, "named tag handle cannot contain such characters");
                        G = !0, Q = A.position + 1
                    } else d9(A, "tag suffix cannot contain exclamation marks");
                J = A.input.charCodeAt(++A.position)
            }
            if (Y = A.input.slice(Q, A.position), eb5.test(Y)) d9(A, "tag suffix cannot contain flow indicator characters")
        }
        if (Y && !Fx2.test(Y)) d9(A, "tag name cannot contain such characters: " + Y);
        try {
            Y = decodeURIComponent(Y)
        } catch (X) {
            d9(A, "tag name is malformed: " + Y)
        }
        if (B) A.tag = Y;
        else if (_r.call(A.tagMap, Z)) A.tag = A.tagMap[Z] + Y;
        else if (Z === "!") A.tag = "!" + Y;
        else if (Z === "!!") A.tag = "tag:yaml.org,2002:" + Y;
        else d9(A, 'undeclared tag handle "' + Z + '"');
        return !0
    }

    function Hf5(A) {
        var Q, B;
        if (B = A.input.charCodeAt(A.position), B !== 38) return !1;
        if (A.anchor !== null) d9(A, "duplication of an anchor property");
        B = A.input.charCodeAt(++A.position), Q = A.position;
        while (B !== 0 && !tw(B) && !MHA(B)) B = A.input.charCodeAt(++A.position);
        if (A.position === Q) d9(A, "name of an anchor node must contain at least one character");
        return A.anchor = A.input.slice(Q, A.position), !0
    }

    function Df5(A) {
        var Q, B, G;
        if (G = A.input.charCodeAt(A.position), G !== 42) return !1;
        G = A.input.charCodeAt(++A.position), Q = A.position;
        while (G !== 0 && !tw(G) && !MHA(G)) G = A.input.charCodeAt(++A.position);
        if (A.position === Q) d9(A, "name of an alias node must contain at least one character");
        if (B = A.input.slice(Q, A.position), !_r.call(A.anchorMap, B)) d9(A, 'unidentified alias "' + B + '"');
        return A.result = A.anchorMap[B], cK(A, !0, -1), !0
    }

    function _HA(A, Q, B, G, Z) {
        var Y, J, X, I = 1,
            W = !1,
            K = !1,
            V, H, D, F, E, z;
        if (A.listener !== null) A.listener("open", A);
        if (A.tag = null, A.anchor = null, A.kind = null, A.result = null, Y = J = X = rJ1 === B || Hx2 === B, G) {
            if (cK(A, !0, -1)) {
                if (W = !0, A.lineIndent > Q) I = 1;
                else if (A.lineIndent === Q) I = 0;
                else if (A.lineIndent < Q) I = -1
            }
        }
        if (I === 1)
            while (Vf5(A) || Hf5(A))
                if (cK(A, !0, -1)) {
                    if (W = !0, X = Y, A.lineIndent > Q) I = 1;
                    else if (A.lineIndent === Q) I = 0;
                    else if (A.lineIndent < Q) I = -1
                } else X = !1;
        if (X) X = W || Z;
        if (I === 1 || rJ1 === B) {
            if (oJ1 === B || Vx2 === B) E = Q;
            else E = Q + 1;
            if (z = A.position - A.lineStart, I === 1)
                if (X && (Wx2(A, z) || Kf5(A, z, E)) || If5(A, E)) K = !0;
                else {
                    if (J && Wf5(A, E) || Jf5(A, E) || Xf5(A, E)) K = !0;
                    else if (Df5(A)) {
                        if (K = !0, A.tag !== null || A.anchor !== null) d9(A, "alias node should not have any properties")
                    } else if (Yf5(A, E, oJ1 === B)) {
                        if (K = !0, A.tag === null) A.tag = "?"
                    }
                    if (A.anchor !== null) A.anchorMap[A.anchor] = A.result
                }
            else if (I === 0) K = X && Wx2(A, z)
        }
        if (A.tag === null) {
            if (A.anchor !== null) A.anchorMap[A.anchor] = A.result
        } else if (A.tag === "?") {
            if (A.result !== null && A.kind !== "scalar") d9(A, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + A.kind + '"');
            for (V = 0, H = A.implicitTypes.length; V < H; V += 1)
                if (F = A.implicitTypes[V], F.resolve(A.result)) {
                    if (A.result = F.construct(A.result), A.tag = F.tag, A.anchor !== null) A.anchorMap[A.anchor] = A.result;
                    break
                }
        } else if (A.tag !== "!") {
            if (_r.call(A.typeMap[A.kind || "fallback"], A.tag)) F = A.typeMap[A.kind || "fallback"][A.tag];
            else {
                F = null, D = A.typeMap.multi[A.kind || "fallback"];
                for (V = 0, H = D.length; V < H; V += 1)
                    if (A.tag.slice(0, D[V].tag.length) === D[V].tag) {
                        F = D[V];
                        break
                    }
            }
            if (!F) d9(A, "unknown tag !<" + A.tag + ">");
            if (A.result !== null && F.kind !== A.kind) d9(A, "unacceptable node kind for !<" + A.tag + '> tag; it should be "' + F.kind + '", not "' + A.kind + '"');
            if (!F.resolve(A.result, A.tag)) d9(A, "cannot resolve a node with !<" + A.tag + "> explicit tag");
            else if (A.result = F.construct(A.result, A.tag), A.anchor !== null) A.anchorMap[A.anchor] = A.result
        }
        if (A.listener !== null) A.listener("close", A);
        return A.tag !== null || A.anchor !== null || K
    }

    function Ff5(A) {
        var Q = A.position,
            B, G, Z, Y = !1,
            J;
        A.version = null, A.checkLineBreaks = A.legacy, A.tagMap = Object.create(null), A.anchorMap = Object.create(null);
        while ((J = A.input.charCodeAt(A.position)) !== 0) {
            if (cK(A, !0, -1), J = A.input.charCodeAt(A.position), A.lineIndent > 0 || J !== 37) break;
            Y = !0, J = A.input.charCodeAt(++A.position), B = A.position;
            while (J !== 0 && !tw(J)) J = A.input.charCodeAt(++A.position);
            if (G = A.input.slice(B, A.position), Z = [], G.length < 1) d9(A, "directive name must not be less than one character in length");
            while (J !== 0) {
                while (y9A(J)) J = A.input.charCodeAt(++A.position);
                if (J === 35) {
                    do J = A.input.charCodeAt(++A.position); while (J !== 0 && !Vb(J));
                    break
                }
                if (Vb(J)) break;
                B = A.position;
                while (J !== 0 && !tw(J)) J = A.input.charCodeAt(++A.position);
                Z.push(A.input.slice(B, A.position))
            }
            if (J !== 0) nD0(A);
            if (_r.call(Xx2, G)) Xx2[G](A, G, Z);
            else sJ1(A, 'unknown document directive "' + G + '"')
        }
        if (cK(A, !0, -1), A.lineIndent === 0 && A.input.charCodeAt(A.position) === 45 && A.input.charCodeAt(A.position + 1) === 45 && A.input.charCodeAt(A.position + 2) === 45) A.position += 3, cK(A, !0, -1);
        else if (Y) d9(A, "directives end mark is expected");
        if (_HA(A, A.lineIndent - 1, rJ1, !1, !0), cK(A, !0, -1), A.checkLineBreaks && tb5.test(A.input.slice(Q, A.position))) sJ1(A, "non-ASCII line breaks are interpreted as content");
        if (A.documents.push(A.result), A.position === A.lineStart && tJ1(A)) {
            if (A.input.charCodeAt(A.position) === 46) A.position += 3, cK(A, !0, -1);
            return
        }
        if (A.position < A.length - 1) d9(A, "end of the stream or a document separator is expected");
        else return
    }

    function $x2(A, Q) {
        if (A = String(A), Q = Q || {}, A.length !== 0) {
            if (A.charCodeAt(A.length - 1) !== 10 && A.charCodeAt(A.length - 1) !== 13) A += `
`;
            if (A.charCodeAt(0) === 65279) A = A.slice(1)
        }
        var B = new Zf5(A, Q),
            G = A.indexOf("\x00");
        if (G !== -1) B.position = G, d9(B, "null byte is not allowed in input");
        B.input += "\x00";
        while (B.input.charCodeAt(B.position) === 32) B.lineIndent += 1, B.position += 1;
        while (B.position < B.length - 1) Ff5(B);
        return B.documents
    }

    function Ef5(A, Q, B) {
        if (Q !== null && typeof Q === "object" && typeof B > "u") B = Q, Q = null;
        var G = $x2(A, B);
        if (typeof Q !== "function") return G;
        for (var Z = 0, Y = G.length; Z < Y; Z += 1) Q(G[Z])
    }

    function zf5(A, Q) {
        var B = $x2(A, Q);
        if (B.length === 0) return;
        else if (B.length === 1) return B[0];
        throw new Kx2("expected a single document in the stream, but found more")
    }
    Cf5.loadAll = Ef5;
    Cf5.load = zf5
});
