var mr1 = U((u_B, JQ1) => {
    (function(A) {
        var Q, B = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,
            G = Math.ceil,
            Z = Math.floor,
            Y = "[BigNumber Error] ",
            J = Y + "Number primitive has more than 15 significant digits: ",
            X = 100000000000000,
            I = 14,
            W = 9007199254740991,
            K = [1, 10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 10000000000, 100000000000, 1000000000000, 10000000000000],
            V = 1e7,
            H = 1e9;

        function D(R) {
            var j, P, b, S = YA.prototype = {
                    constructor: YA,
                    toString: null,
                    valueOf: null
                },
                u = new YA(1),
                g = 20,
                s = 4,
                c = -7,
                v = 21,
                d = -1e7,
                e = 1e7,
                QA = !1,
                TA = 1,
                wA = 0,
                zA = {
                    prefix: "",
                    groupSize: 3,
                    secondaryGroupSize: 0,
                    groupSeparator: ",",
                    decimalSeparator: ".",
                    fractionGroupSize: 0,
                    fractionGroupSeparator: " ",
                    suffix: ""
                },
                SA = "0123456789abcdefghijklmnopqrstuvwxyz",
                _A = !0;

            function YA(AA, WA) {
                var qA, $A, KA, CA, kA, fA, Q1, W1, MA = this;
                if (!(MA instanceof YA)) return new YA(AA, WA);
                if (WA == null) {
                    if (AA && AA._isBigNumber === !0) {
                        if (MA.s = AA.s, !AA.c || AA.e > e) MA.c = MA.e = null;
                        else if (AA.e < d) MA.c = [MA.e = 0];
                        else MA.e = AA.e, MA.c = AA.c.slice();
                        return
                    }
                    if ((fA = typeof AA == "number") && AA * 0 == 0) {
                        if (MA.s = 1 / AA < 0 ? (AA = -AA, -1) : 1, AA === ~~AA) {
                            for (CA = 0, kA = AA; kA >= 10; kA /= 10, CA++);
                            if (CA > e) MA.c = MA.e = null;
                            else MA.e = CA, MA.c = [AA];
                            return
                        }
                        W1 = String(AA)
                    } else {
                        if (!B.test(W1 = String(AA))) return b(MA, W1, fA);
                        MA.s = W1.charCodeAt(0) == 45 ? (W1 = W1.slice(1), -1) : 1
                    }
                    if ((CA = W1.indexOf(".")) > -1) W1 = W1.replace(".", "");
                    if ((kA = W1.search(/e/i)) > 0) {
                        if (CA < 0) CA = kA;
                        CA += +W1.slice(kA + 1), W1 = W1.substring(0, kA)
                    } else if (CA < 0) CA = W1.length
                } else {
                    if ($(WA, 2, SA.length, "Base"), WA == 10 && _A) return MA = new YA(AA), DA(MA, g + MA.e + 1, s);
                    if (W1 = String(AA), fA = typeof AA == "number") {
                        if (AA * 0 != 0) return b(MA, W1, fA, WA);
                        if (MA.s = 1 / AA < 0 ? (W1 = W1.slice(1), -1) : 1, YA.DEBUG && W1.replace(/^0\.0*|\./, "").length > 15) throw Error(J + AA)
                    } else MA.s = W1.charCodeAt(0) === 45 ? (W1 = W1.slice(1), -1) : 1;
                    qA = SA.slice(0, WA), CA = kA = 0;
                    for (Q1 = W1.length; kA < Q1; kA++)
                        if (qA.indexOf($A = W1.charAt(kA)) < 0) {
                            if ($A == ".") {
                                if (kA > CA) {
                                    CA = Q1;
                                    continue
                                }
                            } else if (!KA) {
                                if (W1 == W1.toUpperCase() && (W1 = W1.toLowerCase()) || W1 == W1.toLowerCase() && (W1 = W1.toUpperCase())) {
                                    KA = !0, kA = -1, CA = 0;
                                    continue
                                }
                            }
                            return b(MA, String(AA), fA, WA)
                        } if (fA = !1, W1 = P(W1, WA, 10, MA.s), (CA = W1.indexOf(".")) > -1) W1 = W1.replace(".", "");
                    else CA = W1.length
                }
                for (kA = 0; W1.charCodeAt(kA) === 48; kA++);
                for (Q1 = W1.length; W1.charCodeAt(--Q1) === 48;);
                if (W1 = W1.slice(kA, ++Q1)) {
                    if (Q1 -= kA, fA && YA.DEBUG && Q1 > 15 && (AA > W || AA !== Z(AA))) throw Error(J + MA.s * AA);
                    if ((CA = CA - kA - 1) > e) MA.c = MA.e = null;
                    else if (CA < d) MA.c = [MA.e = 0];
                    else {
                        if (MA.e = CA, MA.c = [], kA = (CA + 1) % I, CA < 0) kA += I;
                        if (kA < Q1) {
                            if (kA) MA.c.push(+W1.slice(0, kA));
                            for (Q1 -= I; kA < Q1;) MA.c.push(+W1.slice(kA, kA += I));
                            kA = I - (W1 = W1.slice(kA)).length
                        } else kA -= Q1;
                        for (; kA--; W1 += "0");
                        MA.c.push(+W1)
                    }
                } else MA.c = [MA.e = 0]
            }
            YA.clone = D, YA.ROUND_UP = 0, YA.ROUND_DOWN = 1, YA.ROUND_CEIL = 2, YA.ROUND_FLOOR = 3, YA.ROUND_HALF_UP = 4, YA.ROUND_HALF_DOWN = 5, YA.ROUND_HALF_EVEN = 6, YA.ROUND_HALF_CEIL = 7, YA.ROUND_HALF_FLOOR = 8, YA.EUCLID = 9, YA.config = YA.set = function(AA) {
                var WA, qA;
                if (AA != null)
                    if (typeof AA == "object") {
                        if (AA.hasOwnProperty(WA = "DECIMAL_PLACES")) qA = AA[WA], $(qA, 0, H, WA), g = qA;
                        if (AA.hasOwnProperty(WA = "ROUNDING_MODE")) qA = AA[WA], $(qA, 0, 8, WA), s = qA;
                        if (AA.hasOwnProperty(WA = "EXPONENTIAL_AT"))
                            if (qA = AA[WA], qA && qA.pop) $(qA[0], -H, 0, WA), $(qA[1], 0, H, WA), c = qA[0], v = qA[1];
                            else $(qA, -H, H, WA), c = -(v = qA < 0 ? -qA : qA);
                        if (AA.hasOwnProperty(WA = "RANGE"))
                            if (qA = AA[WA], qA && qA.pop) $(qA[0], -H, -1, WA), $(qA[1], 1, H, WA), d = qA[0], e = qA[1];
                            else if ($(qA, -H, H, WA), qA) d = -(e = qA < 0 ? -qA : qA);
                        else throw Error(Y + WA + " cannot be zero: " + qA);
                        if (AA.hasOwnProperty(WA = "CRYPTO"))
                            if (qA = AA[WA], qA === !!qA)
                                if (qA)
                                    if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) QA = qA;
                                    else throw QA = !qA, Error(Y + "crypto unavailable");
                        else QA = qA;
                        else throw Error(Y + WA + " not true or false: " + qA);
                        if (AA.hasOwnProperty(WA = "MODULO_MODE")) qA = AA[WA], $(qA, 0, 9, WA), TA = qA;
                        if (AA.hasOwnProperty(WA = "POW_PRECISION")) qA = AA[WA], $(qA, 0, H, WA), wA = qA;
                        if (AA.hasOwnProperty(WA = "FORMAT"))
                            if (qA = AA[WA], typeof qA == "object") zA = qA;
                            else throw Error(Y + WA + " not an object: " + qA);
                        if (AA.hasOwnProperty(WA = "ALPHABET"))
                            if (qA = AA[WA], typeof qA == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(qA)) _A = qA.slice(0, 10) == "0123456789", SA = qA;
                            else throw Error(Y + WA + " invalid: " + qA)
                    } else throw Error(Y + "Object expected: " + AA);
                return {
                    DECIMAL_PLACES: g,
                    ROUNDING_MODE: s,
                    EXPONENTIAL_AT: [c, v],
                    RANGE: [d, e],
                    CRYPTO: QA,
                    MODULO_MODE: TA,
                    POW_PRECISION: wA,
                    FORMAT: zA,
                    ALPHABET: SA
                }
            }, YA.isBigNumber = function(AA) {
                if (!AA || AA._isBigNumber !== !0) return !1;
                if (!YA.DEBUG) return !0;
                var WA, qA, $A = AA.c,
                    KA = AA.e,
                    CA = AA.s;
                A: if ({}.toString.call($A) == "[object Array]") {
                    if ((CA === 1 || CA === -1) && KA >= -H && KA <= H && KA === Z(KA)) {
                        if ($A[0] === 0) {
                            if (KA === 0 && $A.length === 1) return !0;
                            break A
                        }
                        if (WA = (KA + 1) % I, WA < 1) WA += I;
                        if (String($A[0]).length == WA) {
                            for (WA = 0; WA < $A.length; WA++)
                                if (qA = $A[WA], qA < 0 || qA >= X || qA !== Z(qA)) break A;
                            if (qA !== 0) return !0
                        }
                    }
                } else if ($A === null && KA === null && (CA === null || CA === 1 || CA === -1)) return !0;
                throw Error(Y + "Invalid BigNumber: " + AA)
            }, YA.maximum = YA.max = function() {
                return EA(arguments, -1)
            }, YA.minimum = YA.min = function() {
                return EA(arguments, 1)
            }, YA.random = function() {
                var AA = 9007199254740992,
                    WA = Math.random() * AA & 2097151 ? function() {
                        return Z(Math.random() * AA)
                    } : function() {
                        return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0)
                    };
                return function(qA) {
                    var $A, KA, CA, kA, fA, Q1 = 0,
                        W1 = [],
                        MA = new YA(u);
                    if (qA == null) qA = g;
                    else $(qA, 0, H);
                    if (kA = G(qA / I), QA)
                        if (crypto.getRandomValues) {
                            $A = crypto.getRandomValues(new Uint32Array(kA *= 2));
                            for (; Q1 < kA;)
                                if (fA = $A[Q1] * 131072 + ($A[Q1 + 1] >>> 11), fA >= 9000000000000000) KA = crypto.getRandomValues(new Uint32Array(2)), $A[Q1] = KA[0], $A[Q1 + 1] = KA[1];
                                else W1.push(fA % 100000000000000), Q1 += 2;
                            Q1 = kA / 2
                        } else if (crypto.randomBytes) {
                        $A = crypto.randomBytes(kA *= 7);
                        for (; Q1 < kA;)
                            if (fA = ($A[Q1] & 31) * 281474976710656 + $A[Q1 + 1] * 1099511627776 + $A[Q1 + 2] * 4294967296 + $A[Q1 + 3] * 16777216 + ($A[Q1 + 4] << 16) + ($A[Q1 + 5] << 8) + $A[Q1 + 6], fA >= 9000000000000000) crypto.randomBytes(7).copy($A, Q1);
                            else W1.push(fA % 100000000000000), Q1 += 7;
                        Q1 = kA / 7
                    } else throw QA = !1, Error(Y + "crypto unavailable");
                    if (!QA) {
                        for (; Q1 < kA;)
                            if (fA = WA(), fA < 9000000000000000) W1[Q1++] = fA % 100000000000000
                    }
                    if (kA = W1[--Q1], qA %= I, kA && qA) fA = K[I - qA], W1[Q1] = Z(kA / fA) * fA;
                    for (; W1[Q1] === 0; W1.pop(), Q1--);
                    if (Q1 < 0) W1 = [CA = 0];
                    else {
                        for (CA = -1; W1[0] === 0; W1.splice(0, 1), CA -= I);
                        for (Q1 = 1, fA = W1[0]; fA >= 10; fA /= 10, Q1++);
                        if (Q1 < I) CA -= I - Q1
                    }
                    return MA.e = CA, MA.c = W1, MA
                }
            }(), YA.sum = function() {
                var AA = 1,
                    WA = arguments,
                    qA = new YA(WA[0]);
                for (; AA < WA.length;) qA = qA.plus(WA[AA++]);
                return qA
            }, P = function() {
                var AA = "0123456789";

                function WA(qA, $A, KA, CA) {
                    var kA, fA = [0],
                        Q1, W1 = 0,
                        MA = qA.length;
                    for (; W1 < MA;) {
                        for (Q1 = fA.length; Q1--; fA[Q1] *= $A);
                        fA[0] += CA.indexOf(qA.charAt(W1++));
                        for (kA = 0; kA < fA.length; kA++)
                            if (fA[kA] > KA - 1) {
                                if (fA[kA + 1] == null) fA[kA + 1] = 0;
                                fA[kA + 1] += fA[kA] / KA | 0, fA[kA] %= KA
                            }
                    }
                    return fA.reverse()
                }
                return function(qA, $A, KA, CA, kA) {
                    var fA, Q1, W1, MA, tA, m1, _1, H0, AQ = qA.indexOf("."),
                        l0 = g,
                        XQ = s;
                    if (AQ >= 0) MA = wA, wA = 0, qA = qA.replace(".", ""), H0 = new YA($A), m1 = H0.pow(qA.length - AQ), wA = MA, H0.c = WA(M(E(m1.c), m1.e, "0"), 10, KA, AA), H0.e = H0.c.length;
                    _1 = WA(qA, $A, KA, kA ? (fA = SA, AA) : (fA = AA, SA)), W1 = MA = _1.length;
                    for (; _1[--MA] == 0; _1.pop());
                    if (!_1[0]) return fA.charAt(0);
                    if (AQ < 0) --W1;
                    else m1.c = _1, m1.e = W1, m1.s = CA, m1 = j(m1, H0, l0, XQ, KA), _1 = m1.c, tA = m1.r, W1 = m1.e;
                    if (Q1 = W1 + l0 + 1, AQ = _1[Q1], MA = KA / 2, tA = tA || Q1 < 0 || _1[Q1 + 1] != null, tA = XQ < 4 ? (AQ != null || tA) && (XQ == 0 || XQ == (m1.s < 0 ? 3 : 2)) : AQ > MA || AQ == MA && (XQ == 4 || tA || XQ == 6 && _1[Q1 - 1] & 1 || XQ == (m1.s < 0 ? 8 : 7)), Q1 < 1 || !_1[0]) qA = tA ? M(fA.charAt(1), -l0, fA.charAt(0)) : fA.charAt(0);
                    else {
                        if (_1.length = Q1, tA) {
                            for (--KA; ++_1[--Q1] > KA;)
                                if (_1[Q1] = 0, !Q1) ++W1, _1 = [1].concat(_1)
                        }
                        for (MA = _1.length; !_1[--MA];);
                        for (AQ = 0, qA = ""; AQ <= MA; qA += fA.charAt(_1[AQ++]));
                        qA = M(qA, W1, fA.charAt(0))
                    }
                    return qA
                }
            }(), j = function() {
                function AA($A, KA, CA) {
                    var kA, fA, Q1, W1, MA = 0,
                        tA = $A.length,
                        m1 = KA % V,
                        _1 = KA / V | 0;
                    for ($A = $A.slice(); tA--;) Q1 = $A[tA] % V, W1 = $A[tA] / V | 0, kA = _1 * Q1 + W1 * m1, fA = m1 * Q1 + kA % V * V + MA, MA = (fA / CA | 0) + (kA / V | 0) + _1 * W1, $A[tA] = fA % CA;
                    if (MA) $A = [MA].concat($A);
                    return $A
                }

                function WA($A, KA, CA, kA) {
                    var fA, Q1;
                    if (CA != kA) Q1 = CA > kA ? 1 : -1;
                    else
                        for (fA = Q1 = 0; fA < CA; fA++)
                            if ($A[fA] != KA[fA]) {
                                Q1 = $A[fA] > KA[fA] ? 1 : -1;
                                break
                            } return Q1
                }

                function qA($A, KA, CA, kA) {
                    var fA = 0;
                    for (; CA--;) $A[CA] -= fA, fA = $A[CA] < KA[CA] ? 1 : 0, $A[CA] = fA * kA + $A[CA] - KA[CA];
                    for (; !$A[0] && $A.length > 1; $A.splice(0, 1));
                }
                return function($A, KA, CA, kA, fA) {
                    var Q1, W1, MA, tA, m1, _1, H0, AQ, l0, XQ, k1, MQ, F1, $1, a1, z0, m0, j0 = $A.s == KA.s ? 1 : -1,
                        FA = $A.c,
                        OA = KA.c;
                    if (!FA || !FA[0] || !OA || !OA[0]) return new YA(!$A.s || !KA.s || (FA ? OA && FA[0] == OA[0] : !OA) ? NaN : FA && FA[0] == 0 || !OA ? j0 * 0 : j0 / 0);
                    if (AQ = new YA(j0), l0 = AQ.c = [], W1 = $A.e - KA.e, j0 = CA + W1 + 1, !fA) fA = X, W1 = F($A.e / I) - F(KA.e / I), j0 = j0 / I | 0;
                    for (MA = 0; OA[MA] == (FA[MA] || 0); MA++);
                    if (OA[MA] > (FA[MA] || 0)) W1--;
                    if (j0 < 0) l0.push(1), tA = !0;
                    else {
                        if ($1 = FA.length, z0 = OA.length, MA = 0, j0 += 2, m1 = Z(fA / (OA[0] + 1)), m1 > 1) OA = AA(OA, m1, fA), FA = AA(FA, m1, fA), z0 = OA.length, $1 = FA.length;
                        F1 = z0, XQ = FA.slice(0, z0), k1 = XQ.length;
                        for (; k1 < z0; XQ[k1++] = 0);
                        if (m0 = OA.slice(), m0 = [0].concat(m0), a1 = OA[0], OA[1] >= fA / 2) a1++;
                        do {
                            if (m1 = 0, Q1 = WA(OA, XQ, z0, k1), Q1 < 0) {
                                if (MQ = XQ[0], z0 != k1) MQ = MQ * fA + (XQ[1] || 0);
                                if (m1 = Z(MQ / a1), m1 > 1) {
                                    if (m1 >= fA) m1 = fA - 1;
                                    _1 = AA(OA, m1, fA), H0 = _1.length, k1 = XQ.length;
                                    while (WA(_1, XQ, H0, k1) == 1) m1--, qA(_1, z0 < H0 ? m0 : OA, H0, fA), H0 = _1.length, Q1 = 1
                                } else {
                                    if (m1 == 0) Q1 = m1 = 1;
                                    _1 = OA.slice(), H0 = _1.length
                                }
                                if (H0 < k1) _1 = [0].concat(_1);
                                if (qA(XQ, _1, k1, fA), k1 = XQ.length, Q1 == -1)
                                    while (WA(OA, XQ, z0, k1) < 1) m1++, qA(XQ, z0 < k1 ? m0 : OA, k1, fA), k1 = XQ.length
                            } else if (Q1 === 0) m1++, XQ = [0];
                            if (l0[MA++] = m1, XQ[0]) XQ[k1++] = FA[F1] || 0;
                            else XQ = [FA[F1]], k1 = 1
                        } while ((F1++ < $1 || XQ[0] != null) && j0--);
                        if (tA = XQ[0] != null, !l0[0]) l0.splice(0, 1)
                    }
                    if (fA == X) {
                        for (MA = 1, j0 = l0[0]; j0 >= 10; j0 /= 10, MA++);
                        DA(AQ, CA + (AQ.e = MA + W1 * I - 1) + 1, kA, tA)
                    } else AQ.e = W1, AQ.r = +tA;
                    return AQ
                }
            }();

            function RA(AA, WA, qA, $A) {
                var KA, CA, kA, fA, Q1;
                if (qA == null) qA = s;
                else $(qA, 0, 8);
                if (!AA.c) return AA.toString();
                if (KA = AA.c[0], kA = AA.e, WA == null) Q1 = E(AA.c), Q1 = $A == 1 || $A == 2 && (kA <= c || kA >= v) ? N(Q1, kA) : M(Q1, kA, "0");
                else if (AA = DA(new YA(AA), WA, qA), CA = AA.e, Q1 = E(AA.c), fA = Q1.length, $A == 1 || $A == 2 && (WA <= CA || CA <= c)) {
                    for (; fA < WA; Q1 += "0", fA++);
                    Q1 = N(Q1, CA)
                } else if (WA -= kA, Q1 = M(Q1, CA, "0"), CA + 1 > fA) {
                    if (--WA > 0)
                        for (Q1 += "."; WA--; Q1 += "0");
                } else if (WA += CA - fA, WA > 0) {
                    if (CA + 1 == fA) Q1 += ".";
                    for (; WA--; Q1 += "0");
                }
                return AA.s < 0 && KA ? "-" + Q1 : Q1
            }

            function EA(AA, WA) {
                var qA, $A, KA = 1,
                    CA = new YA(AA[0]);
                for (; KA < AA.length; KA++)
                    if ($A = new YA(AA[KA]), !$A.s || (qA = z(CA, $A)) === WA || qA === 0 && CA.s === WA) CA = $A;
                return CA
            }

            function xA(AA, WA, qA) {
                var $A = 1,
                    KA = WA.length;
                for (; !WA[--KA]; WA.pop());
                for (KA = WA[0]; KA >= 10; KA /= 10, $A++);
                if ((qA = $A + qA * I - 1) > e) AA.c = AA.e = null;
                else if (qA < d) AA.c = [AA.e = 0];
                else AA.e = qA, AA.c = WA;
                return AA
            }
            b = function() {
                var AA = /^(-?)0([xbo])(?=\w[\w.]*$)/i,
                    WA = /^([^.]+)\.$/,
                    qA = /^\.([^.]+)$/,
                    $A = /^-?(Infinity|NaN)$/,
                    KA = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
                return function(CA, kA, fA, Q1) {
                    var W1, MA = fA ? kA : kA.replace(KA, "");
                    if ($A.test(MA)) CA.s = isNaN(MA) ? null : MA < 0 ? -1 : 1;
                    else {
                        if (!fA) {
                            if (MA = MA.replace(AA, function(tA, m1, _1) {
                                    return W1 = (_1 = _1.toLowerCase()) == "x" ? 16 : _1 == "b" ? 2 : 8, !Q1 || Q1 == W1 ? m1 : tA
                                }), Q1) W1 = Q1, MA = MA.replace(WA, "$1").replace(qA, "0.$1");
                            if (kA != MA) return new YA(MA, W1)
                        }
                        if (YA.DEBUG) throw Error(Y + "Not a" + (Q1 ? " base " + Q1 : "") + " number: " + kA);
                        CA.s = null
                    }
                    CA.c = CA.e = null
                }
            }();

            function DA(AA, WA, qA, $A) {
                var KA, CA, kA, fA, Q1, W1, MA, tA = AA.c,
                    m1 = K;
                if (tA) {
                    A: {
                        for (KA = 1, fA = tA[0]; fA >= 10; fA /= 10, KA++);
                        if (CA = WA - KA, CA < 0) CA += I,
                        kA = WA,
                        Q1 = tA[W1 = 0],
                        MA = Z(Q1 / m1[KA - kA - 1] % 10);
                        else if (W1 = G((CA + 1) / I), W1 >= tA.length)
                            if ($A) {
                                for (; tA.length <= W1; tA.push(0));
                                Q1 = MA = 0, KA = 1, CA %= I, kA = CA - I + 1
                            } else break A;
                        else {
                            Q1 = fA = tA[W1];
                            for (KA = 1; fA >= 10; fA /= 10, KA++);
                            CA %= I, kA = CA - I + KA, MA = kA < 0 ? 0 : Z(Q1 / m1[KA - kA - 1] % 10)
                        }
                        if ($A = $A || WA < 0 || tA[W1 + 1] != null || (kA < 0 ? Q1 : Q1 % m1[KA - kA - 1]), $A = qA < 4 ? (MA || $A) && (qA == 0 || qA == (AA.s < 0 ? 3 : 2)) : MA > 5 || MA == 5 && (qA == 4 || $A || qA == 6 && (CA > 0 ? kA > 0 ? Q1 / m1[KA - kA] : 0 : tA[W1 - 1]) % 10 & 1 || qA == (AA.s < 0 ? 8 : 7)), WA < 1 || !tA[0]) {
                            if (tA.length = 0, $A) WA -= AA.e + 1, tA[0] = m1[(I - WA % I) % I], AA.e = -WA || 0;
                            else tA[0] = AA.e = 0;
                            return AA
                        }
                        if (CA == 0) tA.length = W1,
                        fA = 1,
                        W1--;
                        else tA.length = W1 + 1,
                        fA = m1[I - CA],
                        tA[W1] = kA > 0 ? Z(Q1 / m1[KA - kA] % m1[kA]) * fA : 0;
                        if ($A)
                            for (;;)
                                if (W1 == 0) {
                                    for (CA = 1, kA = tA[0]; kA >= 10; kA /= 10, CA++);
                                    kA = tA[0] += fA;
                                    for (fA = 1; kA >= 10; kA /= 10, fA++);
                                    if (CA != fA) {
                                        if (AA.e++, tA[0] == X) tA[0] = 1
                                    }
                                    break
                                } else {
                                    if (tA[W1] += fA, tA[W1] != X) break;
                                    tA[W1--] = 0, fA = 1
                                } for (CA = tA.length; tA[--CA] === 0; tA.pop());
                    }
                    if (AA.e > e) AA.c = AA.e = null;
                    else if (AA.e < d) AA.c = [AA.e = 0]
                }
                return AA
            }

            function mA(AA) {
                var WA, qA = AA.e;
                if (qA === null) return AA.toString();
                return WA = E(AA.c), WA = qA <= c || qA >= v ? N(WA, qA) : M(WA, qA, "0"), AA.s < 0 ? "-" + WA : WA
            }
            if (S.absoluteValue = S.abs = function() {
                    var AA = new YA(this);
                    if (AA.s < 0) AA.s = 1;
                    return AA
                }, S.comparedTo = function(AA, WA) {
                    return z(this, new YA(AA, WA))
                }, S.decimalPlaces = S.dp = function(AA, WA) {
                    var qA, $A, KA, CA = this;
                    if (AA != null) {
                        if ($(AA, 0, H), WA == null) WA = s;
                        else $(WA, 0, 8);
                        return DA(new YA(CA), AA + CA.e + 1, WA)
                    }
                    if (!(qA = CA.c)) return null;
                    if ($A = ((KA = qA.length - 1) - F(this.e / I)) * I, KA = qA[KA])
                        for (; KA % 10 == 0; KA /= 10, $A--);
                    if ($A < 0) $A = 0;
                    return $A
                }, S.dividedBy = S.div = function(AA, WA) {
                    return j(this, new YA(AA, WA), g, s)
                }, S.dividedToIntegerBy = S.idiv = function(AA, WA) {
                    return j(this, new YA(AA, WA), 0, 1)
                }, S.exponentiatedBy = S.pow = function(AA, WA) {
                    var qA, $A, KA, CA, kA, fA, Q1, W1, MA, tA = this;
                    if (AA = new YA(AA), AA.c && !AA.isInteger()) throw Error(Y + "Exponent not an integer: " + mA(AA));
                    if (WA != null) WA = new YA(WA);
                    if (fA = AA.e > 14, !tA.c || !tA.c[0] || tA.c[0] == 1 && !tA.e && tA.c.length == 1 || !AA.c || !AA.c[0]) return MA = new YA(Math.pow(+mA(tA), fA ? AA.s * (2 - L(AA)) : +mA(AA))), WA ? MA.mod(WA) : MA;
                    if (Q1 = AA.s < 0, WA) {
                        if (WA.c ? !WA.c[0] : !WA.s) return new YA(NaN);
                        if ($A = !Q1 && tA.isInteger() && WA.isInteger(), $A) tA = tA.mod(WA)
                    } else if (AA.e > 9 && (tA.e > 0 || tA.e < -1 || (tA.e == 0 ? tA.c[0] > 1 || fA && tA.c[1] >= 240000000 : tA.c[0] < 80000000000000 || fA && tA.c[0] <= 99999750000000))) {
                        if (CA = tA.s < 0 && L(AA) ? -0 : 0, tA.e > -1) CA = 1 / CA;
                        return new YA(Q1 ? 1 / CA : CA)
                    } else if (wA) CA = G(wA / I + 2);
                    if (fA) {
                        if (qA = new YA(0.5), Q1) AA.s = 1;
                        W1 = L(AA)
                    } else KA = Math.abs(+mA(AA)), W1 = KA % 2;
                    MA = new YA(u);
                    for (;;) {
                        if (W1) {
                            if (MA = MA.times(tA), !MA.c) break;
                            if (CA) {
                                if (MA.c.length > CA) MA.c.length = CA
                            } else if ($A) MA = MA.mod(WA)
                        }
                        if (KA) {
                            if (KA = Z(KA / 2), KA === 0) break;
                            W1 = KA % 2
                        } else if (AA = AA.times(qA), DA(AA, AA.e + 1, 1), AA.e > 14) W1 = L(AA);
                        else {
                            if (KA = +mA(AA), KA === 0) break;
                            W1 = KA % 2
                        }
                        if (tA = tA.times(tA), CA) {
                            if (tA.c && tA.c.length > CA) tA.c.length = CA
                        } else if ($A) tA = tA.mod(WA)
                    }
                    if ($A) return MA;
                    if (Q1) MA = u.div(MA);
                    return WA ? MA.mod(WA) : CA ? DA(MA, wA, s, kA) : MA
                }, S.integerValue = function(AA) {
                    var WA = new YA(this);
                    if (AA == null) AA = s;
                    else $(AA, 0, 8);
                    return DA(WA, WA.e + 1, AA)
                }, S.isEqualTo = S.eq = function(AA, WA) {
                    return z(this, new YA(AA, WA)) === 0
                }, S.isFinite = function() {
                    return !!this.c
                }, S.isGreaterThan = S.gt = function(AA, WA) {
                    return z(this, new YA(AA, WA)) > 0
                }, S.isGreaterThanOrEqualTo = S.gte = function(AA, WA) {
                    return (WA = z(this, new YA(AA, WA))) === 1 || WA === 0
                }, S.isInteger = function() {
                    return !!this.c && F(this.e / I) > this.c.length - 2
                }, S.isLessThan = S.lt = function(AA, WA) {
                    return z(this, new YA(AA, WA)) < 0
                }, S.isLessThanOrEqualTo = S.lte = function(AA, WA) {
                    return (WA = z(this, new YA(AA, WA))) === -1 || WA === 0
                }, S.isNaN = function() {
                    return !this.s
                }, S.isNegative = function() {
                    return this.s < 0
                }, S.isPositive = function() {
                    return this.s > 0
                }, S.isZero = function() {
                    return !!this.c && this.c[0] == 0
                }, S.minus = function(AA, WA) {
                    var qA, $A, KA, CA, kA = this,
                        fA = kA.s;
                    if (AA = new YA(AA, WA), WA = AA.s, !fA || !WA) return new YA(NaN);
                    if (fA != WA) return AA.s = -WA, kA.plus(AA);
                    var Q1 = kA.e / I,
                        W1 = AA.e / I,
                        MA = kA.c,
                        tA = AA.c;
                    if (!Q1 || !W1) {
                        if (!MA || !tA) return MA ? (AA.s = -WA, AA) : new YA(tA ? kA : NaN);
                        if (!MA[0] || !tA[0]) return tA[0] ? (AA.s = -WA, AA) : new YA(MA[0] ? kA : s == 3 ? -0 : 0)
                    }
                    if (Q1 = F(Q1), W1 = F(W1), MA = MA.slice(), fA = Q1 - W1) {
                        if (CA = fA < 0) fA = -fA, KA = MA;
                        else W1 = Q1, KA = tA;
                        KA.reverse();
                        for (WA = fA; WA--; KA.push(0));
                        KA.reverse()
                    } else {
                        $A = (CA = (fA = MA.length) < (WA = tA.length)) ? fA : WA;
                        for (fA = WA = 0; WA < $A; WA++)
                            if (MA[WA] != tA[WA]) {
                                CA = MA[WA] < tA[WA];
                                break
                            }
                    }
                    if (CA) KA = MA, MA = tA, tA = KA, AA.s = -AA.s;
                    if (WA = ($A = tA.length) - (qA = MA.length), WA > 0)
                        for (; WA--; MA[qA++] = 0);
                    WA = X - 1;
                    for (; $A > fA;) {
                        if (MA[--$A] < tA[$A]) {
                            for (qA = $A; qA && !MA[--qA]; MA[qA] = WA);
                            --MA[qA], MA[$A] += X
                        }
                        MA[$A] -= tA[$A]
                    }
                    for (; MA[0] == 0; MA.splice(0, 1), --W1);
                    if (!MA[0]) return AA.s = s == 3 ? -1 : 1, AA.c = [AA.e = 0], AA;
                    return xA(AA, MA, W1)
                }, S.modulo = S.mod = function(AA, WA) {
                    var qA, $A, KA = this;
                    if (AA = new YA(AA, WA), !KA.c || !AA.s || AA.c && !AA.c[0]) return new YA(NaN);
                    else if (!AA.c || KA.c && !KA.c[0]) return new YA(KA);
                    if (TA == 9) $A = AA.s, AA.s = 1, qA = j(KA, AA, 0, 3), AA.s = $A, qA.s *= $A;
                    else qA = j(KA, AA, 0, TA);
                    if (AA = KA.minus(qA.times(AA)), !AA.c[0] && TA == 1) AA.s = KA.s;
                    return AA
                }, S.multipliedBy = S.times = function(AA, WA) {
                    var qA, $A, KA, CA, kA, fA, Q1, W1, MA, tA, m1, _1, H0, AQ, l0, XQ = this,
                        k1 = XQ.c,
                        MQ = (AA = new YA(AA, WA)).c;
                    if (!k1 || !MQ || !k1[0] || !MQ[0]) {
                        if (!XQ.s || !AA.s || k1 && !k1[0] && !MQ || MQ && !MQ[0] && !k1) AA.c = AA.e = AA.s = null;
                        else if (AA.s *= XQ.s, !k1 || !MQ) AA.c = AA.e = null;
                        else AA.c = [0], AA.e = 0;
                        return AA
                    }
                    if ($A = F(XQ.e / I) + F(AA.e / I), AA.s *= XQ.s, Q1 = k1.length, tA = MQ.length, Q1 < tA) H0 = k1, k1 = MQ, MQ = H0, KA = Q1, Q1 = tA, tA = KA;
                    for (KA = Q1 + tA, H0 = []; KA--; H0.push(0));
                    AQ = X, l0 = V;
                    for (KA = tA; --KA >= 0;) {
                        qA = 0, m1 = MQ[KA] % l0, _1 = MQ[KA] / l0 | 0;
                        for (kA = Q1, CA = KA + kA; CA > KA;) W1 = k1[--kA] % l0, MA = k1[kA] / l0 | 0, fA = _1 * W1 + MA * m1, W1 = m1 * W1 + fA % l0 * l0 + H0[CA] + qA, qA = (W1 / AQ | 0) + (fA / l0 | 0) + _1 * MA, H0[CA--] = W1 % AQ;
                        H0[CA] = qA
                    }
                    if (qA) ++$A;
                    else H0.splice(0, 1);
                    return xA(AA, H0, $A)
                }, S.negated = function() {
                    var AA = new YA(this);
                    return AA.s = -AA.s || null, AA
                }, S.plus = function(AA, WA) {
                    var qA, $A = this,
                        KA = $A.s;
                    if (AA = new YA(AA, WA), WA = AA.s, !KA || !WA) return new YA(NaN);
                    if (KA != WA) return AA.s = -WA, $A.minus(AA);
                    var CA = $A.e / I,
                        kA = AA.e / I,
                        fA = $A.c,
                        Q1 = AA.c;
                    if (!CA || !kA) {
                        if (!fA || !Q1) return new YA(KA / 0);
                        if (!fA[0] || !Q1[0]) return Q1[0] ? AA : new YA(fA[0] ? $A : KA * 0)
                    }
                    if (CA = F(CA), kA = F(kA), fA = fA.slice(), KA = CA - kA) {
                        if (KA > 0) kA = CA, qA = Q1;
                        else KA = -KA, qA = fA;
                        qA.reverse();
                        for (; KA--; qA.push(0));
                        qA.reverse()
                    }
                    if (KA = fA.length, WA = Q1.length, KA - WA < 0) qA = Q1, Q1 = fA, fA = qA, WA = KA;
                    for (KA = 0; WA;) KA = (fA[--WA] = fA[WA] + Q1[WA] + KA) / X | 0, fA[WA] = X === fA[WA] ? 0 : fA[WA] % X;
                    if (KA) fA = [KA].concat(fA), ++kA;
                    return xA(AA, fA, kA)
                }, S.precision = S.sd = function(AA, WA) {
                    var qA, $A, KA, CA = this;
                    if (AA != null && AA !== !!AA) {
                        if ($(AA, 1, H), WA == null) WA = s;
                        else $(WA, 0, 8);
                        return DA(new YA(CA), AA, WA)
                    }
                    if (!(qA = CA.c)) return null;
                    if (KA = qA.length - 1, $A = KA * I + 1, KA = qA[KA]) {
                        for (; KA % 10 == 0; KA /= 10, $A--);
                        for (KA = qA[0]; KA >= 10; KA /= 10, $A++);
                    }
                    if (AA && CA.e + 1 > $A) $A = CA.e + 1;
                    return $A
                }, S.shiftedBy = function(AA) {
                    return $(AA, -W, W), this.times("1e" + AA)
                }, S.squareRoot = S.sqrt = function() {
                    var AA, WA, qA, $A, KA, CA = this,
                        kA = CA.c,
                        fA = CA.s,
                        Q1 = CA.e,
                        W1 = g + 4,
                        MA = new YA("0.5");
                    if (fA !== 1 || !kA || !kA[0]) return new YA(!fA || fA < 0 && (!kA || kA[0]) ? NaN : kA ? CA : 1 / 0);
                    if (fA = Math.sqrt(+mA(CA)), fA == 0 || fA == 1 / 0) {
                        if (WA = E(kA), (WA.length + Q1) % 2 == 0) WA += "0";
                        if (fA = Math.sqrt(+WA), Q1 = F((Q1 + 1) / 2) - (Q1 < 0 || Q1 % 2), fA == 1 / 0) WA = "5e" + Q1;
                        else WA = fA.toExponential(), WA = WA.slice(0, WA.indexOf("e") + 1) + Q1;
                        qA = new YA(WA)
                    } else qA = new YA(fA + "");
                    if (qA.c[0]) {
                        if (Q1 = qA.e, fA = Q1 + W1, fA < 3) fA = 0;
                        for (;;)
                            if (KA = qA, qA = MA.times(KA.plus(j(CA, KA, W1, 1))), E(KA.c).slice(0, fA) === (WA = E(qA.c)).slice(0, fA)) {
                                if (qA.e < Q1) --fA;
                                if (WA = WA.slice(fA - 3, fA + 1), WA == "9999" || !$A && WA == "4999") {
                                    if (!$A) {
                                        if (DA(KA, KA.e + g + 2, 0), KA.times(KA).eq(CA)) {
                                            qA = KA;
                                            break
                                        }
                                    }
                                    W1 += 4, fA += 4, $A = 1
                                } else {
                                    if (!+WA || !+WA.slice(1) && WA.charAt(0) == "5") DA(qA, qA.e + g + 2, 1), AA = !qA.times(qA).eq(CA);
                                    break
                                }
                            }
                    }
                    return DA(qA, qA.e + g + 1, s, AA)
                }, S.toExponential = function(AA, WA) {
                    if (AA != null) $(AA, 0, H), AA++;
                    return RA(this, AA, WA, 1)
                }, S.toFixed = function(AA, WA) {
                    if (AA != null) $(AA, 0, H), AA = AA + this.e + 1;
                    return RA(this, AA, WA)
                }, S.toFormat = function(AA, WA, qA) {
                    var $A, KA = this;
                    if (qA == null)
                        if (AA != null && WA && typeof WA == "object") qA = WA, WA = null;
                        else if (AA && typeof AA == "object") qA = AA, AA = WA = null;
                    else qA = zA;
                    else if (typeof qA != "object") throw Error(Y + "Argument not an object: " + qA);
                    if ($A = KA.toFixed(AA, WA), KA.c) {
                        var CA, kA = $A.split("."),
                            fA = +qA.groupSize,
                            Q1 = +qA.secondaryGroupSize,
                            W1 = qA.groupSeparator || "",
                            MA = kA[0],
                            tA = kA[1],
                            m1 = KA.s < 0,
                            _1 = m1 ? MA.slice(1) : MA,
                            H0 = _1.length;
                        if (Q1) CA = fA, fA = Q1, Q1 = CA, H0 -= CA;
                        if (fA > 0 && H0 > 0) {
                            CA = H0 % fA || fA, MA = _1.substr(0, CA);
                            for (; CA < H0; CA += fA) MA += W1 + _1.substr(CA, fA);
                            if (Q1 > 0) MA += W1 + _1.slice(CA);
                            if (m1) MA = "-" + MA
                        }
                        $A = tA ? MA + (qA.decimalSeparator || "") + ((Q1 = +qA.fractionGroupSize) ? tA.replace(new RegExp("\\d{" + Q1 + "}\\B", "g"), "$&" + (qA.fractionGroupSeparator || "")) : tA) : MA
                    }
                    return (qA.prefix || "") + $A + (qA.suffix || "")
                }, S.toFraction = function(AA) {
                    var WA, qA, $A, KA, CA, kA, fA, Q1, W1, MA, tA, m1, _1 = this,
                        H0 = _1.c;
                    if (AA != null) {
                        if (fA = new YA(AA), !fA.isInteger() && (fA.c || fA.s !== 1) || fA.lt(u)) throw Error(Y + "Argument " + (fA.isInteger() ? "out of range: " : "not an integer: ") + mA(fA))
                    }
                    if (!H0) return new YA(_1);
                    WA = new YA(u), W1 = qA = new YA(u), $A = Q1 = new YA(u), m1 = E(H0), CA = WA.e = m1.length - _1.e - 1, WA.c[0] = K[(kA = CA % I) < 0 ? I + kA : kA], AA = !AA || fA.comparedTo(WA) > 0 ? CA > 0 ? WA : W1 : fA, kA = e, e = 1 / 0, fA = new YA(m1), Q1.c[0] = 0;
                    for (;;) {
                        if (MA = j(fA, WA, 0, 1), KA = qA.plus(MA.times($A)), KA.comparedTo(AA) == 1) break;
                        qA = $A, $A = KA, W1 = Q1.plus(MA.times(KA = W1)), Q1 = KA, WA = fA.minus(MA.times(KA = WA)), fA = KA
                    }
                    return KA = j(AA.minus(qA), $A, 0, 1), Q1 = Q1.plus(KA.times(W1)), qA = qA.plus(KA.times($A)), Q1.s = W1.s = _1.s, CA = CA * 2, tA = j(W1, $A, CA, s).minus(_1).abs().comparedTo(j(Q1, qA, CA, s).minus(_1).abs()) < 1 ? [W1, $A] : [Q1, qA], e = kA, tA
                }, S.toNumber = function() {
                    return +mA(this)
                }, S.toPrecision = function(AA, WA) {
                    if (AA != null) $(AA, 1, H);
                    return RA(this, AA, WA, 2)
                }, S.toString = function(AA) {
                    var WA, qA = this,
                        $A = qA.s,
                        KA = qA.e;
                    if (KA === null)
                        if ($A) {
                            if (WA = "Infinity", $A < 0) WA = "-" + WA
                        } else WA = "NaN";
                    else {
                        if (AA == null) WA = KA <= c || KA >= v ? N(E(qA.c), KA) : M(E(qA.c), KA, "0");
                        else if (AA === 10 && _A) qA = DA(new YA(qA), g + KA + 1, s), WA = M(E(qA.c), qA.e, "0");
                        else $(AA, 2, SA.length, "Base"), WA = P(M(E(qA.c), KA, "0"), 10, AA, $A, !0);
                        if ($A < 0 && qA.c[0]) WA = "-" + WA
                    }
                    return WA
                }, S.valueOf = S.toJSON = function() {
                    return mA(this)
                }, S._isBigNumber = !0, R != null) YA.set(R);
            return YA
        }

        function F(R) {
            var j = R | 0;
            return R > 0 || R === j ? j : j - 1
        }

        function E(R) {
            var j, P, b = 1,
                S = R.length,
                u = R[0] + "";
            for (; b < S;) {
                j = R[b++] + "", P = I - j.length;
                for (; P--; j = "0" + j);
                u += j
            }
            for (S = u.length; u.charCodeAt(--S) === 48;);
            return u.slice(0, S + 1 || 1)
        }

        function z(R, j) {
            var P, b, S = R.c,
                u = j.c,
                g = R.s,
                s = j.s,
                c = R.e,
                v = j.e;
            if (!g || !s) return null;
            if (P = S && !S[0], b = u && !u[0], P || b) return P ? b ? 0 : -s : g;
            if (g != s) return g;
            if (P = g < 0, b = c == v, !S || !u) return b ? 0 : !S ^ P ? 1 : -1;
            if (!b) return c > v ^ P ? 1 : -1;
            s = (c = S.length) < (v = u.length) ? c : v;
            for (g = 0; g < s; g++)
                if (S[g] != u[g]) return S[g] > u[g] ^ P ? 1 : -1;
            return c == v ? 0 : c > v ^ P ? 1 : -1
        }

        function $(R, j, P, b) {
            if (R < j || R > P || R !== Z(R)) throw Error(Y + (b || "Argument") + (typeof R == "number" ? R < j || R > P ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(R))
        }

        function L(R) {
            var j = R.c.length - 1;
            return F(R.e / I) == j && R.c[j] % 2 != 0
        }

        function N(R, j) {
            return (R.length > 1 ? R.charAt(0) + "." + R.slice(1) : R) + (j < 0 ? "e" : "e+") + j
        }

        function M(R, j, P) {
            var b, S;
            if (j < 0) {
                for (S = P + "."; ++j; S += P);
                R = S + R
            } else if (b = R.length, ++j > b) {
                for (S = P, j -= b; --j; S += P);
                R += S
            } else if (j < b) R = R.slice(0, j) + "." + R.slice(j);
            return R
        }
        if (Q = D(), Q.default = Q.BigNumber = Q, typeof define == "function" && define.amd) define(function() {
            return Q
        });
        else if (typeof JQ1 < "u" && JQ1.exports) JQ1.exports = Q;
        else {
            if (!A) A = typeof self < "u" && self ? self : window;
            A.BigNumber = Q
        }
    })(u_B)
});
