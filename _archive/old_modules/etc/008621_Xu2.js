var Xu2 = U((SI1, Ju2) => {
    (function(A, Q) {
        typeof SI1 === "object" && typeof Ju2 < "u" ? Q(SI1) : typeof define === "function" && define.amd ? define(["exports"], Q) : Q(A.URI = A.URI || {})
    })(SI1, function(A) {
        function Q() {
            for (var I1 = arguments.length, cA = Array(I1), Y1 = 0; Y1 < I1; Y1++) cA[Y1] = arguments[Y1];
            if (cA.length > 1) {
                cA[0] = cA[0].slice(0, -1);
                var g1 = cA.length - 1;
                for (var I0 = 1; I0 < g1; ++I0) cA[I0] = cA[I0].slice(1, -1);
                return cA[g1] = cA[g1].slice(1), cA.join("")
            } else return cA[0]
        }

        function B(I1) {
            return "(?:" + I1 + ")"
        }

        function G(I1) {
            return I1 === void 0 ? "undefined" : I1 === null ? "null" : Object.prototype.toString.call(I1).split(" ").pop().split("]").shift().toLowerCase()
        }

        function Z(I1) {
            return I1.toUpperCase()
        }

        function Y(I1) {
            return I1 !== void 0 && I1 !== null ? I1 instanceof Array ? I1 : typeof I1.length !== "number" || I1.split || I1.setInterval || I1.call ? [I1] : Array.prototype.slice.call(I1) : []
        }

        function J(I1, cA) {
            var Y1 = I1;
            if (cA)
                for (var g1 in cA) Y1[g1] = cA[g1];
            return Y1
        }

        function X(I1) {
            var cA = "[A-Za-z]",
                Y1 = "[\\x0D]",
                g1 = "[0-9]",
                I0 = "[\\x22]",
                UQ = Q(g1, "[A-Fa-f]"),
                TB = "[\\x0A]",
                m2 = "[\\x20]",
                tB = B(B("%[EFef]" + UQ + "%" + UQ + UQ + "%" + UQ + UQ) + "|" + B("%[89A-Fa-f]" + UQ + "%" + UQ + UQ) + "|" + B("%" + UQ + UQ)),
                W4 = "[\\:\\/\\?\\#\\[\\]\\@]",
                s2 = "[\\!\\$\\&\\'\\(\\)\\*\\+\\,\\;\\=]",
                Z4 = Q(W4, s2),
                K8 = I1 ? "[\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]" : "[]",
                $4 = I1 ? "[\\uE000-\\uF8FF]" : "[]",
                T9 = Q(cA, g1, "[\\-\\.\\_\\~]", K8),
                n6 = B(cA + Q(cA, g1, "[\\+\\-\\.]") + "*"),
                K4 = B(B(tB + "|" + Q(T9, s2, "[\\:]")) + "*"),
                f5 = B(B("25[0-5]") + "|" + B("2[0-4]" + g1) + "|" + B("1" + g1 + g1) + "|" + B("[1-9]" + g1) + "|" + g1),
                s8 = B(B("25[0-5]") + "|" + B("2[0-4]" + g1) + "|" + B("1" + g1 + g1) + "|" + B("0?[1-9]" + g1) + "|0?0?" + g1),
                a6 = B(s8 + "\\." + s8 + "\\." + s8 + "\\." + s8),
                a9 = B(UQ + "{1,4}"),
                f4 = B(B(a9 + "\\:" + a9) + "|" + a6),
                q8 = B(B(a9 + "\\:") + "{6}" + f4),
                V4 = B("\\:\\:" + B(a9 + "\\:") + "{5}" + f4),
                v3 = B(B(a9) + "?\\:\\:" + B(a9 + "\\:") + "{4}" + f4),
                h4 = B(B(B(a9 + "\\:") + "{0,1}" + a9) + "?\\:\\:" + B(a9 + "\\:") + "{3}" + f4),
                IG = B(B(B(a9 + "\\:") + "{0,2}" + a9) + "?\\:\\:" + B(a9 + "\\:") + "{2}" + f4),
                h5 = B(B(B(a9 + "\\:") + "{0,3}" + a9) + "?\\:\\:" + a9 + "\\:" + f4),
                v8 = B(B(B(a9 + "\\:") + "{0,4}" + a9) + "?\\:\\:" + f4),
                k8 = B(B(B(a9 + "\\:") + "{0,5}" + a9) + "?\\:\\:" + a9),
                aA = B(B(B(a9 + "\\:") + "{0,6}" + a9) + "?\\:\\:"),
                XA = B([q8, V4, v3, h4, IG, h5, v8, k8, aA].join("|")),
                GA = B(B(T9 + "|" + tB) + "+"),
                vA = B(XA + "\\%25" + GA),
                uA = B(XA + B("\\%25|\\%(?!" + UQ + "{2})") + GA),
                dA = B("[vV]" + UQ + "+\\." + Q(T9, s2, "[\\:]") + "+"),
                N1 = B("\\[" + B(uA + "|" + XA + "|" + dA) + "\\]"),
                v1 = B(B(tB + "|" + Q(T9, s2)) + "*"),
                u1 = B(N1 + "|" + a6 + "(?!" + v1 + ")|" + v1),
                H1 = B(g1 + "*"),
                D1 = B(B(K4 + "@") + "?" + u1 + B("\\:" + H1) + "?"),
                j1 = B(tB + "|" + Q(T9, s2, "[\\:\\@]")),
                a0 = B(j1 + "*"),
                KQ = B(j1 + "+"),
                aB = B(B(tB + "|" + Q(T9, s2, "[\\@]")) + "+"),
                eB = B(B("\\/" + a0) + "*"),
                N2 = B("\\/" + B(KQ + eB) + "?"),
                q6 = B(aB + eB),
                M7 = B(KQ + eB),
                k3 = "(?!" + j1 + ")",
                lW = B(eB + "|" + N2 + "|" + q6 + "|" + M7 + "|" + k3),
                PG = B(B(j1 + "|" + Q("[\\/\\?]", $4)) + "*"),
                mX = B(B(j1 + "|[\\/\\?]") + "*"),
                NJ = B(B("\\/\\/" + D1 + eB) + "|" + N2 + "|" + M7 + "|" + k3),
                AV = B(n6 + "\\:" + NJ + B("\\?" + PG) + "?" + B("\\#" + mX) + "?"),
                dX = B(B("\\/\\/" + D1 + eB) + "|" + N2 + "|" + q6 + "|" + k3),
                ZZ = B(dX + B("\\?" + PG) + "?" + B("\\#" + mX) + "?"),
                xD = B(AV + "|" + ZZ),
                pX = B(n6 + "\\:" + NJ + B("\\?" + PG) + "?"),
                iW = "^(" + n6 + ")\\:" + B(B("\\/\\/(" + B("(" + K4 + ")@") + "?(" + u1 + ")" + B("\\:(" + H1 + ")") + "?)") + "?(" + eB + "|" + N2 + "|" + M7 + "|" + k3 + ")") + B("\\?(" + PG + ")") + "?" + B("\\#(" + mX + ")") + "?$",
                AH = "^(){0}" + B(B("\\/\\/(" + B("(" + K4 + ")@") + "?(" + u1 + ")" + B("\\:(" + H1 + ")") + "?)") + "?(" + eB + "|" + N2 + "|" + q6 + "|" + k3 + ")") + B("\\?(" + PG + ")") + "?" + B("\\#(" + mX + ")") + "?$",
                QH = "^(" + n6 + ")\\:" + B(B("\\/\\/(" + B("(" + K4 + ")@") + "?(" + u1 + ")" + B("\\:(" + H1 + ")") + "?)") + "?(" + eB + "|" + N2 + "|" + M7 + "|" + k3 + ")") + B("\\?(" + PG + ")") + "?$",
                gI = "^" + B("\\#(" + mX + ")") + "?$",
                QO = "^" + B("(" + K4 + ")@") + "?(" + u1 + ")" + B("\\:(" + H1 + ")") + "?$";
            return {
                NOT_SCHEME: new RegExp(Q("[^]", cA, g1, "[\\+\\-\\.]"), "g"),
                NOT_USERINFO: new RegExp(Q("[^\\%\\:]", T9, s2), "g"),
                NOT_HOST: new RegExp(Q("[^\\%\\[\\]\\:]", T9, s2), "g"),
                NOT_PATH: new RegExp(Q("[^\\%\\/\\:\\@]", T9, s2), "g"),
                NOT_PATH_NOSCHEME: new RegExp(Q("[^\\%\\/\\@]", T9, s2), "g"),
                NOT_QUERY: new RegExp(Q("[^\\%]", T9, s2, "[\\:\\@\\/\\?]", $4), "g"),
                NOT_FRAGMENT: new RegExp(Q("[^\\%]", T9, s2, "[\\:\\@\\/\\?]"), "g"),
                ESCAPE: new RegExp(Q("[^]", T9, s2), "g"),
                UNRESERVED: new RegExp(T9, "g"),
                OTHER_CHARS: new RegExp(Q("[^\\%]", T9, Z4), "g"),
                PCT_ENCODED: new RegExp(tB, "g"),
                IPV4ADDRESS: new RegExp("^(" + a6 + ")$"),
                IPV6ADDRESS: new RegExp("^\\[?(" + XA + ")" + B(B("\\%25|\\%(?!" + UQ + "{2})") + "(" + GA + ")") + "?\\]?$")
            }
        }
        var I = X(!1),
            W = X(!0),
            K = function() {
                function I1(cA, Y1) {
                    var g1 = [],
                        I0 = !0,
                        UQ = !1,
                        TB = void 0;
                    try {
                        for (var m2 = cA[Symbol.iterator](), tB; !(I0 = (tB = m2.next()).done); I0 = !0)
                            if (g1.push(tB.value), Y1 && g1.length === Y1) break
                    } catch (W4) {
                        UQ = !0, TB = W4
                    } finally {
                        try {
                            if (!I0 && m2.return) m2.return()
                        } finally {
                            if (UQ) throw TB
                        }
                    }
                    return g1
                }
                return function(cA, Y1) {
                    if (Array.isArray(cA)) return cA;
                    else if (Symbol.iterator in Object(cA)) return I1(cA, Y1);
                    else throw TypeError("Invalid attempt to destructure non-iterable instance")
                }
            }(),
            V = function(I1) {
                if (Array.isArray(I1)) {
                    for (var cA = 0, Y1 = Array(I1.length); cA < I1.length; cA++) Y1[cA] = I1[cA];
                    return Y1
                } else return Array.from(I1)
            },
            H = 2147483647,
            D = 36,
            F = 1,
            E = 26,
            z = 38,
            $ = 700,
            L = 72,
            N = 128,
            M = "-",
            R = /^xn--/,
            j = /[^\0-\x7E]/,
            P = /[\x2E\u3002\uFF0E\uFF61]/g,
            b = {
                overflow: "Overflow: input needs wider integers to process",
                "not-basic": "Illegal input >= 0x80 (not a basic code point)",
                "invalid-input": "Invalid input"
            },
            S = D - F,
            u = Math.floor,
            g = String.fromCharCode;

        function s(I1) {
            throw RangeError(b[I1])
        }

        function c(I1, cA) {
            var Y1 = [],
                g1 = I1.length;
            while (g1--) Y1[g1] = cA(I1[g1]);
            return Y1
        }

        function v(I1, cA) {
            var Y1 = I1.split("@"),
                g1 = "";
            if (Y1.length > 1) g1 = Y1[0] + "@", I1 = Y1[1];
            I1 = I1.replace(P, ".");
            var I0 = I1.split("."),
                UQ = c(I0, cA).join(".");
            return g1 + UQ
        }

        function d(I1) {
            var cA = [],
                Y1 = 0,
                g1 = I1.length;
            while (Y1 < g1) {
                var I0 = I1.charCodeAt(Y1++);
                if (I0 >= 55296 && I0 <= 56319 && Y1 < g1) {
                    var UQ = I1.charCodeAt(Y1++);
                    if ((UQ & 64512) == 56320) cA.push(((I0 & 1023) << 10) + (UQ & 1023) + 65536);
                    else cA.push(I0), Y1--
                } else cA.push(I0)
            }
            return cA
        }
        var e = function(cA) {
                return String.fromCodePoint.apply(String, V(cA))
            },
            QA = function(cA) {
                if (cA - 48 < 10) return cA - 22;
                if (cA - 65 < 26) return cA - 65;
                if (cA - 97 < 26) return cA - 97;
                return D
            },
            TA = function(cA, Y1) {
                return cA + 22 + 75 * (cA < 26) - ((Y1 != 0) << 5)
            },
            wA = function(cA, Y1, g1) {
                var I0 = 0;
                cA = g1 ? u(cA / $) : cA >> 1, cA += u(cA / Y1);
                for (; cA > S * E >> 1; I0 += D) cA = u(cA / S);
                return u(I0 + (S + 1) * cA / (cA + z))
            },
            zA = function(cA) {
                var Y1 = [],
                    g1 = cA.length,
                    I0 = 0,
                    UQ = N,
                    TB = L,
                    m2 = cA.lastIndexOf(M);
                if (m2 < 0) m2 = 0;
                for (var tB = 0; tB < m2; ++tB) {
                    if (cA.charCodeAt(tB) >= 128) s("not-basic");
                    Y1.push(cA.charCodeAt(tB))
                }
                for (var W4 = m2 > 0 ? m2 + 1 : 0; W4 < g1;) {
                    var s2 = I0;
                    for (var Z4 = 1, K8 = D;; K8 += D) {
                        if (W4 >= g1) s("invalid-input");
                        var $4 = QA(cA.charCodeAt(W4++));
                        if ($4 >= D || $4 > u((H - I0) / Z4)) s("overflow");
                        I0 += $4 * Z4;
                        var T9 = K8 <= TB ? F : K8 >= TB + E ? E : K8 - TB;
                        if ($4 < T9) break;
                        var n6 = D - T9;
                        if (Z4 > u(H / n6)) s("overflow");
                        Z4 *= n6
                    }
                    var K4 = Y1.length + 1;
                    if (TB = wA(I0 - s2, K4, s2 == 0), u(I0 / K4) > H - UQ) s("overflow");
                    UQ += u(I0 / K4), I0 %= K4, Y1.splice(I0++, 0, UQ)
                }
                return String.fromCodePoint.apply(String, Y1)
            },
            SA = function(cA) {
                var Y1 = [];
                cA = d(cA);
                var g1 = cA.length,
                    I0 = N,
                    UQ = 0,
                    TB = L,
                    m2 = !0,
                    tB = !1,
                    W4 = void 0;
                try {
                    for (var s2 = cA[Symbol.iterator](), Z4; !(m2 = (Z4 = s2.next()).done); m2 = !0) {
                        var K8 = Z4.value;
                        if (K8 < 128) Y1.push(g(K8))
                    }
                } catch (uA) {
                    tB = !0, W4 = uA
                } finally {
                    try {
                        if (!m2 && s2.return) s2.return()
                    } finally {
                        if (tB) throw W4
                    }
                }
                var $4 = Y1.length,
                    T9 = $4;
                if ($4) Y1.push(M);
                while (T9 < g1) {
                    var n6 = H,
                        K4 = !0,
                        f5 = !1,
                        s8 = void 0;
                    try {
                        for (var a6 = cA[Symbol.iterator](), a9; !(K4 = (a9 = a6.next()).done); K4 = !0) {
                            var f4 = a9.value;
                            if (f4 >= I0 && f4 < n6) n6 = f4
                        }
                    } catch (uA) {
                        f5 = !0, s8 = uA
                    } finally {
                        try {
                            if (!K4 && a6.return) a6.return()
                        } finally {
                            if (f5) throw s8
                        }
                    }
                    var q8 = T9 + 1;
                    if (n6 - I0 > u((H - UQ) / q8)) s("overflow");
                    UQ += (n6 - I0) * q8, I0 = n6;
                    var V4 = !0,
                        v3 = !1,
                        h4 = void 0;
                    try {
                        for (var IG = cA[Symbol.iterator](), h5; !(V4 = (h5 = IG.next()).done); V4 = !0) {
                            var v8 = h5.value;
                            if (v8 < I0 && ++UQ > H) s("overflow");
                            if (v8 == I0) {
                                var k8 = UQ;
                                for (var aA = D;; aA += D) {
                                    var XA = aA <= TB ? F : aA >= TB + E ? E : aA - TB;
                                    if (k8 < XA) break;
                                    var GA = k8 - XA,
                                        vA = D - XA;
                                    Y1.push(g(TA(XA + GA % vA, 0))), k8 = u(GA / vA)
                                }
                                Y1.push(g(TA(k8, 0))), TB = wA(UQ, q8, T9 == $4), UQ = 0, ++T9
                            }
                        }
                    } catch (uA) {
                        v3 = !0, h4 = uA
                    } finally {
                        try {
                            if (!V4 && IG.return) IG.return()
                        } finally {
                            if (v3) throw h4
                        }
                    }++UQ, ++I0
                }
                return Y1.join("")
            },
            _A = function(cA) {
                return v(cA, function(Y1) {
                    return R.test(Y1) ? zA(Y1.slice(4).toLowerCase()) : Y1
                })
            },
            YA = function(cA) {
                return v(cA, function(Y1) {
                    return j.test(Y1) ? "xn--" + SA(Y1) : Y1
                })
            },
            RA = {
                version: "2.1.0",
                ucs2: {
                    decode: d,
                    encode: e
                },
                decode: zA,
                encode: SA,
                toASCII: YA,
                toUnicode: _A
            },
            EA = {};

        function xA(I1) {
            var cA = I1.charCodeAt(0),
                Y1 = void 0;
            if (cA < 16) Y1 = "%0" + cA.toString(16).toUpperCase();
            else if (cA < 128) Y1 = "%" + cA.toString(16).toUpperCase();
            else if (cA < 2048) Y1 = "%" + (cA >> 6 | 192).toString(16).toUpperCase() + "%" + (cA & 63 | 128).toString(16).toUpperCase();
            else Y1 = "%" + (cA >> 12 | 224).toString(16).toUpperCase() + "%" + (cA >> 6 & 63 | 128).toString(16).toUpperCase() + "%" + (cA & 63 | 128).toString(16).toUpperCase();
            return Y1
        }

        function DA(I1) {
            var cA = "",
                Y1 = 0,
                g1 = I1.length;
            while (Y1 < g1) {
                var I0 = parseInt(I1.substr(Y1 + 1, 2), 16);
                if (I0 < 128) cA += String.fromCharCode(I0), Y1 += 3;
                else if (I0 >= 194 && I0 < 224) {
                    if (g1 - Y1 >= 6) {
                        var UQ = parseInt(I1.substr(Y1 + 4, 2), 16);
                        cA += String.fromCharCode((I0 & 31) << 6 | UQ & 63)
                    } else cA += I1.substr(Y1, 6);
                    Y1 += 6
                } else if (I0 >= 224) {
                    if (g1 - Y1 >= 9) {
                        var TB = parseInt(I1.substr(Y1 + 4, 2), 16),
                            m2 = parseInt(I1.substr(Y1 + 7, 2), 16);
                        cA += String.fromCharCode((I0 & 15) << 12 | (TB & 63) << 6 | m2 & 63)
                    } else cA += I1.substr(Y1, 9);
                    Y1 += 9
                } else cA += I1.substr(Y1, 3), Y1 += 3
            }
            return cA
        }

        function mA(I1, cA) {
            function Y1(g1) {
                var I0 = DA(g1);
                return !I0.match(cA.UNRESERVED) ? g1 : I0
            }
            if (I1.scheme) I1.scheme = String(I1.scheme).replace(cA.PCT_ENCODED, Y1).toLowerCase().replace(cA.NOT_SCHEME, "");
            if (I1.userinfo !== void 0) I1.userinfo = String(I1.userinfo).replace(cA.PCT_ENCODED, Y1).replace(cA.NOT_USERINFO, xA).replace(cA.PCT_ENCODED, Z);
            if (I1.host !== void 0) I1.host = String(I1.host).replace(cA.PCT_ENCODED, Y1).toLowerCase().replace(cA.NOT_HOST, xA).replace(cA.PCT_ENCODED, Z);
            if (I1.path !== void 0) I1.path = String(I1.path).replace(cA.PCT_ENCODED, Y1).replace(I1.scheme ? cA.NOT_PATH : cA.NOT_PATH_NOSCHEME, xA).replace(cA.PCT_ENCODED, Z);
            if (I1.query !== void 0) I1.query = String(I1.query).replace(cA.PCT_ENCODED, Y1).replace(cA.NOT_QUERY, xA).replace(cA.PCT_ENCODED, Z);
            if (I1.fragment !== void 0) I1.fragment = String(I1.fragment).replace(cA.PCT_ENCODED, Y1).replace(cA.NOT_FRAGMENT, xA).replace(cA.PCT_ENCODED, Z);
            return I1
        }

        function AA(I1) {
            return I1.replace(/^0*(.*)/, "$1") || "0"
        }

        function WA(I1, cA) {
            var Y1 = I1.match(cA.IPV4ADDRESS) || [],
                g1 = K(Y1, 2),
                I0 = g1[1];
            if (I0) return I0.split(".").map(AA).join(".");
            else return I1
        }

        function qA(I1, cA) {
            var Y1 = I1.match(cA.IPV6ADDRESS) || [],
                g1 = K(Y1, 3),
                I0 = g1[1],
                UQ = g1[2];
            if (I0) {
                var TB = I0.toLowerCase().split("::").reverse(),
                    m2 = K(TB, 2),
                    tB = m2[0],
                    W4 = m2[1],
                    s2 = W4 ? W4.split(":").map(AA) : [],
                    Z4 = tB.split(":").map(AA),
                    K8 = cA.IPV4ADDRESS.test(Z4[Z4.length - 1]),
                    $4 = K8 ? 7 : 8,
                    T9 = Z4.length - $4,
                    n6 = Array($4);
                for (var K4 = 0; K4 < $4; ++K4) n6[K4] = s2[K4] || Z4[T9 + K4] || "";
                if (K8) n6[$4 - 1] = WA(n6[$4 - 1], cA);
                var f5 = n6.reduce(function(q8, V4, v3) {
                        if (!V4 || V4 === "0") {
                            var h4 = q8[q8.length - 1];
                            if (h4 && h4.index + h4.length === v3) h4.length++;
                            else q8.push({
                                index: v3,
                                length: 1
                            })
                        }
                        return q8
                    }, []),
                    s8 = f5.sort(function(q8, V4) {
                        return V4.length - q8.length
                    })[0],
                    a6 = void 0;
                if (s8 && s8.length > 1) {
                    var a9 = n6.slice(0, s8.index),
                        f4 = n6.slice(s8.index + s8.length);
                    a6 = a9.join(":") + "::" + f4.join(":")
                } else a6 = n6.join(":");
                if (UQ) a6 += "%" + UQ;
                return a6
            } else return I1
        }
        var $A = /^(?:([^:\/?#]+):)?(?:\/\/((?:([^\/?#@]*)@)?(\[[^\/?#\]]+\]|[^\/?#:]*)(?:\:(\d*))?))?([^?#]*)(?:\?([^#]*))?(?:#((?:.|\n|\r)*))?/i,
            KA = "".match(/(){0}/)[1] === void 0;

        function CA(I1) {
            var cA = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                Y1 = {},
                g1 = cA.iri !== !1 ? W : I;
            if (cA.reference === "suffix") I1 = (cA.scheme ? cA.scheme + ":" : "") + "//" + I1;
            var I0 = I1.match($A);
            if (I0) {
                if (KA) {
                    if (Y1.scheme = I0[1], Y1.userinfo = I0[3], Y1.host = I0[4], Y1.port = parseInt(I0[5], 10), Y1.path = I0[6] || "", Y1.query = I0[7], Y1.fragment = I0[8], isNaN(Y1.port)) Y1.port = I0[5]
                } else if (Y1.scheme = I0[1] || void 0, Y1.userinfo = I1.indexOf("@") !== -1 ? I0[3] : void 0, Y1.host = I1.indexOf("//") !== -1 ? I0[4] : void 0, Y1.port = parseInt(I0[5], 10), Y1.path = I0[6] || "", Y1.query = I1.indexOf("?") !== -1 ? I0[7] : void 0, Y1.fragment = I1.indexOf("#") !== -1 ? I0[8] : void 0, isNaN(Y1.port)) Y1.port = I1.match(/\/\/(?:.|\n)*\:(?:\/|\?|\#|$)/) ? I0[4] : void 0;
                if (Y1.host) Y1.host = qA(WA(Y1.host, g1), g1);
                if (Y1.scheme === void 0 && Y1.userinfo === void 0 && Y1.host === void 0 && Y1.port === void 0 && !Y1.path && Y1.query === void 0) Y1.reference = "same-document";
                else if (Y1.scheme === void 0) Y1.reference = "relative";
                else if (Y1.fragment === void 0) Y1.reference = "absolute";
                else Y1.reference = "uri";
                if (cA.reference && cA.reference !== "suffix" && cA.reference !== Y1.reference) Y1.error = Y1.error || "URI is not a " + cA.reference + " reference.";
                var UQ = EA[(cA.scheme || Y1.scheme || "").toLowerCase()];
                if (!cA.unicodeSupport && (!UQ || !UQ.unicodeSupport)) {
                    if (Y1.host && (cA.domainHost || UQ && UQ.domainHost)) try {
                        Y1.host = RA.toASCII(Y1.host.replace(g1.PCT_ENCODED, DA).toLowerCase())
                    } catch (TB) {
                        Y1.error = Y1.error || "Host's domain name can not be converted to ASCII via punycode: " + TB
                    }
                    mA(Y1, I)
                } else mA(Y1, g1);
                if (UQ && UQ.parse) UQ.parse(Y1, cA)
            } else Y1.error = Y1.error || "URI can not be parsed.";
            return Y1
        }

        function kA(I1, cA) {
            var Y1 = cA.iri !== !1 ? W : I,
                g1 = [];
            if (I1.userinfo !== void 0) g1.push(I1.userinfo), g1.push("@");
            if (I1.host !== void 0) g1.push(qA(WA(String(I1.host), Y1), Y1).replace(Y1.IPV6ADDRESS, function(I0, UQ, TB) {
                return "[" + UQ + (TB ? "%25" + TB : "") + "]"
            }));
            if (typeof I1.port === "number" || typeof I1.port === "string") g1.push(":"), g1.push(String(I1.port));
            return g1.length ? g1.join("") : void 0
        }
        var fA = /^\.\.?\//,
            Q1 = /^\/\.(\/|$)/,
            W1 = /^\/\.\.(\/|$)/,
            MA = /^\/?(?:.|\n)*?(?=\/|$)/;

        function tA(I1) {
            var cA = [];
            while (I1.length)
                if (I1.match(fA)) I1 = I1.replace(fA, "");
                else if (I1.match(Q1)) I1 = I1.replace(Q1, "/");
            else if (I1.match(W1)) I1 = I1.replace(W1, "/"), cA.pop();
            else if (I1 === "." || I1 === "..") I1 = "";
            else {
                var Y1 = I1.match(MA);
                if (Y1) {
                    var g1 = Y1[0];
                    I1 = I1.slice(g1.length), cA.push(g1)
                } else throw Error("Unexpected dot segment condition")
            }
            return cA.join("")
        }

        function m1(I1) {
            var cA = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                Y1 = cA.iri ? W : I,
                g1 = [],
                I0 = EA[(cA.scheme || I1.scheme || "").toLowerCase()];
            if (I0 && I0.serialize) I0.serialize(I1, cA);
            if (I1.host) {
                if (Y1.IPV6ADDRESS.test(I1.host));
                else if (cA.domainHost || I0 && I0.domainHost) try {
                    I1.host = !cA.iri ? RA.toASCII(I1.host.replace(Y1.PCT_ENCODED, DA).toLowerCase()) : RA.toUnicode(I1.host)
                } catch (m2) {
                    I1.error = I1.error || "Host's domain name can not be converted to " + (!cA.iri ? "ASCII" : "Unicode") + " via punycode: " + m2
                }
            }
            if (mA(I1, Y1), cA.reference !== "suffix" && I1.scheme) g1.push(I1.scheme), g1.push(":");
            var UQ = kA(I1, cA);
            if (UQ !== void 0) {
                if (cA.reference !== "suffix") g1.push("//");
                if (g1.push(UQ), I1.path && I1.path.charAt(0) !== "/") g1.push("/")
            }
            if (I1.path !== void 0) {
                var TB = I1.path;
                if (!cA.absolutePath && (!I0 || !I0.absolutePath)) TB = tA(TB);
                if (UQ === void 0) TB = TB.replace(/^\/\//, "/%2F");
                g1.push(TB)
            }
            if (I1.query !== void 0) g1.push("?"), g1.push(I1.query);
            if (I1.fragment !== void 0) g1.push("#"), g1.push(I1.fragment);
            return g1.join("")
        }

        function _1(I1, cA) {
            var Y1 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
                g1 = arguments[3],
                I0 = {};
            if (!g1) I1 = CA(m1(I1, Y1), Y1), cA = CA(m1(cA, Y1), Y1);
            if (Y1 = Y1 || {}, !Y1.tolerant && cA.scheme) I0.scheme = cA.scheme, I0.userinfo = cA.userinfo, I0.host = cA.host, I0.port = cA.port, I0.path = tA(cA.path || ""), I0.query = cA.query;
            else {
                if (cA.userinfo !== void 0 || cA.host !== void 0 || cA.port !== void 0) I0.userinfo = cA.userinfo, I0.host = cA.host, I0.port = cA.port, I0.path = tA(cA.path || ""), I0.query = cA.query;
                else {
                    if (!cA.path)
                        if (I0.path = I1.path, cA.query !== void 0) I0.query = cA.query;
                        else I0.query = I1.query;
                    else {
                        if (cA.path.charAt(0) === "/") I0.path = tA(cA.path);
                        else {
                            if ((I1.userinfo !== void 0 || I1.host !== void 0 || I1.port !== void 0) && !I1.path) I0.path = "/" + cA.path;
                            else if (!I1.path) I0.path = cA.path;
                            else I0.path = I1.path.slice(0, I1.path.lastIndexOf("/") + 1) + cA.path;
                            I0.path = tA(I0.path)
                        }
                        I0.query = cA.query
                    }
                    I0.userinfo = I1.userinfo, I0.host = I1.host, I0.port = I1.port
                }
                I0.scheme = I1.scheme
            }
            return I0.fragment = cA.fragment, I0
        }

        function H0(I1, cA, Y1) {
            var g1 = J({
                scheme: "null"
            }, Y1);
            return m1(_1(CA(I1, g1), CA(cA, g1), g1, !0), g1)
        }

        function AQ(I1, cA) {
            if (typeof I1 === "string") I1 = m1(CA(I1, cA), cA);
            else if (G(I1) === "object") I1 = CA(m1(I1, cA), cA);
            return I1
        }

        function l0(I1, cA, Y1) {
            if (typeof I1 === "string") I1 = m1(CA(I1, Y1), Y1);
            else if (G(I1) === "object") I1 = m1(I1, Y1);
            if (typeof cA === "string") cA = m1(CA(cA, Y1), Y1);
            else if (G(cA) === "object") cA = m1(cA, Y1);
            return I1 === cA
        }

        function XQ(I1, cA) {
            return I1 && I1.toString().replace(!cA || !cA.iri ? I.ESCAPE : W.ESCAPE, xA)
        }

        function k1(I1, cA) {
            return I1 && I1.toString().replace(!cA || !cA.iri ? I.PCT_ENCODED : W.PCT_ENCODED, DA)
        }
        var MQ = {
                scheme: "http",
                domainHost: !0,
                parse: function(cA, Y1) {
                    if (!cA.host) cA.error = cA.error || "HTTP URIs must have a host.";
                    return cA
                },
                serialize: function(cA, Y1) {
                    var g1 = String(cA.scheme).toLowerCase() === "https";
                    if (cA.port === (g1 ? 443 : 80) || cA.port === "") cA.port = void 0;
                    if (!cA.path) cA.path = "/";
                    return cA
                }
            },
            F1 = {
                scheme: "https",
                domainHost: MQ.domainHost,
                parse: MQ.parse,
                serialize: MQ.serialize
            };

        function $1(I1) {
            return typeof I1.secure === "boolean" ? I1.secure : String(I1.scheme).toLowerCase() === "wss"
        }
        var a1 = {
                scheme: "ws",
                domainHost: !0,
                parse: function(cA, Y1) {
                    var g1 = cA;
                    return g1.secure = $1(g1), g1.resourceName = (g1.path || "/") + (g1.query ? "?" + g1.query : ""), g1.path = void 0, g1.query = void 0, g1
                },
                serialize: function(cA, Y1) {
                    if (cA.port === ($1(cA) ? 443 : 80) || cA.port === "") cA.port = void 0;
                    if (typeof cA.secure === "boolean") cA.scheme = cA.secure ? "wss" : "ws", cA.secure = void 0;
                    if (cA.resourceName) {
                        var g1 = cA.resourceName.split("?"),
                            I0 = K(g1, 2),
                            UQ = I0[0],
                            TB = I0[1];
                        cA.path = UQ && UQ !== "/" ? UQ : void 0, cA.query = TB, cA.resourceName = void 0
                    }
                    return cA.fragment = void 0, cA
                }
            },
            z0 = {
                scheme: "wss",
                domainHost: a1.domainHost,
                parse: a1.parse,
                serialize: a1.serialize
            },
            m0 = {},
            j0 = !0,
            FA = "[A-Za-z0-9\\-\\.\\_\\~" + (j0 ? "\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF" : "") + "]",
            OA = "[0-9A-Fa-f]",
            X1 = B(B("%[EFef]" + OA + "%" + OA + OA + "%" + OA + OA) + "|" + B("%[89A-Fa-f]" + OA + "%" + OA + OA) + "|" + B("%" + OA + OA)),
            O1 = "[A-Za-z0-9\\!\\$\\%\\'\\*\\+\\-\\^\\_\\`\\{\\|\\}\\~]",
            C1 = "[\\!\\$\\%\\'\\(\\)\\*\\+\\,\\-\\.0-9\\<\\>A-Z\\x5E-\\x7E]",
            z1 = Q(C1, "[\\\"\\\\]"),
            Y0 = "[\\!\\$\\'\\(\\)\\*\\+\\,\\;\\:\\@]",
            Z0 = new RegExp(FA, "g"),
            J0 = new RegExp(X1, "g"),
            $Q = new RegExp(Q("[^]", O1, "[\\.]", "[\\\"]", z1), "g"),
            yB = new RegExp(Q("[^]", FA, Y0), "g"),
            QB = yB;

        function R2(I1) {
            var cA = DA(I1);
            return !cA.match(Z0) ? I1 : cA
        }
        var B2 = {
                scheme: "mailto",
                parse: function(cA, Y1) {
                    var g1 = cA,
                        I0 = g1.to = g1.path ? g1.path.split(",") : [];
                    if (g1.path = void 0, g1.query) {
                        var UQ = !1,
                            TB = {},
                            m2 = g1.query.split("&");
                        for (var tB = 0, W4 = m2.length; tB < W4; ++tB) {
                            var s2 = m2[tB].split("=");
                            switch (s2[0]) {
                                case "to":
                                    var Z4 = s2[1].split(",");
                                    for (var K8 = 0, $4 = Z4.length; K8 < $4; ++K8) I0.push(Z4[K8]);
                                    break;
                                case "subject":
                                    g1.subject = k1(s2[1], Y1);
                                    break;
                                case "body":
                                    g1.body = k1(s2[1], Y1);
                                    break;
                                default:
                                    UQ = !0, TB[k1(s2[0], Y1)] = k1(s2[1], Y1);
                                    break
                            }
                        }
                        if (UQ) g1.headers = TB
                    }
                    g1.query = void 0;
                    for (var T9 = 0, n6 = I0.length; T9 < n6; ++T9) {
                        var K4 = I0[T9].split("@");
                        if (K4[0] = k1(K4[0]), !Y1.unicodeSupport) try {
                            K4[1] = RA.toASCII(k1(K4[1], Y1).toLowerCase())
                        } catch (f5) {
                            g1.error = g1.error || "Email address's domain name can not be converted to ASCII via punycode: " + f5
                        } else K4[1] = k1(K4[1], Y1).toLowerCase();
                        I0[T9] = K4.join("@")
                    }
                    return g1
                },
                serialize: function(cA, Y1) {
                    var g1 = cA,
                        I0 = Y(cA.to);
                    if (I0) {
                        for (var UQ = 0, TB = I0.length; UQ < TB; ++UQ) {
                            var m2 = String(I0[UQ]),
                                tB = m2.lastIndexOf("@"),
                                W4 = m2.slice(0, tB).replace(J0, R2).replace(J0, Z).replace($Q, xA),
                                s2 = m2.slice(tB + 1);
                            try {
                                s2 = !Y1.iri ? RA.toASCII(k1(s2, Y1).toLowerCase()) : RA.toUnicode(s2)
                            } catch (T9) {
                                g1.error = g1.error || "Email address's domain name can not be converted to " + (!Y1.iri ? "ASCII" : "Unicode") + " via punycode: " + T9
                            }
                            I0[UQ] = W4 + "@" + s2
                        }
                        g1.path = I0.join(",")
                    }
                    var Z4 = cA.headers = cA.headers || {};
                    if (cA.subject) Z4.subject = cA.subject;
                    if (cA.body) Z4.body = cA.body;
                    var K8 = [];
                    for (var $4 in Z4)
                        if (Z4[$4] !== m0[$4]) K8.push($4.replace(J0, R2).replace(J0, Z).replace(yB, xA) + "=" + Z4[$4].replace(J0, R2).replace(J0, Z).replace(QB, xA));
                    if (K8.length) g1.query = K8.join("&");
                    return g1
                }
            },
            L0 = /^([^\:]+)\:(.*)/,
            S0 = {
                scheme: "urn",
                parse: function(cA, Y1) {
                    var g1 = cA.path && cA.path.match(L0),
                        I0 = cA;
                    if (g1) {
                        var UQ = Y1.scheme || I0.scheme || "urn",
                            TB = g1[1].toLowerCase(),
                            m2 = g1[2],
                            tB = UQ + ":" + (Y1.nid || TB),
                            W4 = EA[tB];
                        if (I0.nid = TB, I0.nss = m2, I0.path = void 0, W4) I0 = W4.parse(I0, Y1)
                    } else I0.error = I0.error || "URN can not be parsed.";
                    return I0
                },
                serialize: function(cA, Y1) {
                    var g1 = Y1.scheme || cA.scheme || "urn",
                        I0 = cA.nid,
                        UQ = g1 + ":" + (Y1.nid || I0),
                        TB = EA[UQ];
                    if (TB) cA = TB.serialize(cA, Y1);
                    var m2 = cA,
                        tB = cA.nss;
                    return m2.path = (I0 || Y1.nid) + ":" + tB, m2
                }
            },
            U0 = /^[0-9A-Fa-f]{8}(?:\-[0-9A-Fa-f]{4}){3}\-[0-9A-Fa-f]{12}$/,
            iQ = {
                scheme: "urn:uuid",
                parse: function(cA, Y1) {
                    var g1 = cA;
                    if (g1.uuid = g1.nss, g1.nss = void 0, !Y1.tolerant && (!g1.uuid || !g1.uuid.match(U0))) g1.error = g1.error || "UUID is not valid.";
                    return g1
                },
                serialize: function(cA, Y1) {
                    var g1 = cA;
                    return g1.nss = (cA.uuid || "").toLowerCase(), g1
                }
            };
        EA[MQ.scheme] = MQ, EA[F1.scheme] = F1, EA[a1.scheme] = a1, EA[z0.scheme] = z0, EA[B2.scheme] = B2, EA[S0.scheme] = S0, EA[iQ.scheme] = iQ, A.SCHEMES = EA, A.pctEncChar = xA, A.pctDecChars = DA, A.parse = CA, A.removeDotSegments = tA, A.serialize = m1, A.resolveComponents = _1, A.resolve = H0, A.normalize = AQ, A.equal = l0, A.escapeComponent = XQ, A.unescapeComponent = k1, Object.defineProperty(A, "__esModule", {
            value: !0
        })
    })
});
