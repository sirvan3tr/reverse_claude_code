var iz2 = U((kCZ, lz2) => {
    lz2.exports = am;
    am.filename = null;
    am.defaults = {
        keepCase: !1
    };
    var Cw5 = oI0(),
        mz2 = wZ1(),
        dz2 = zZ1(),
        pz2 = ao(),
        $w5 = KZ1(),
        cz2 = X9A(),
        Uw5 = cP(),
        ww5 = HZ1(),
        qw5 = VZ1(),
        Nw5 = oo(),
        Lw5 = I9A(),
        rI0 = XD(),
        Ow5 = /^[1-9][0-9]*$/,
        Mw5 = /^-?[1-9][0-9]*$/,
        Rw5 = /^0[x][0-9a-fA-F]+$/,
        _w5 = /^-?0[x][0-9a-fA-F]+$/,
        jw5 = /^0[0-7]+$/,
        Tw5 = /^-?0[0-7]+$/,
        Pw5 = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/,
        ok = /^[a-zA-Z_][a-zA-Z_0-9]*$/,
        rk = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/;

    function am(A, Q, B) {
        if (!(Q instanceof mz2)) B = Q, Q = new mz2;
        if (!B) B = am.defaults;
        var G = B.preferTrailingComment || !1,
            Z = Cw5(A, B.alternateCommentMode || !1),
            Y = Z.next,
            J = Z.push,
            X = Z.peek,
            I = Z.skip,
            W = Z.cmnt,
            K = !0,
            V, H, D, F = "proto2",
            E = Q,
            z = [],
            $ = {},
            L = B.keepCase ? function($A) {
                return $A
            } : rI0.camelCase;

        function N() {
            z.forEach(($A) => {
                $A._edition = F, Object.keys($).forEach((KA) => {
                    if ($A.getOption(KA) !== void 0) return;
                    $A.setOption(KA, $[KA], !0)
                })
            })
        }

        function M($A, KA, CA) {
            var kA = am.filename;
            if (!CA) am.filename = null;
            return Error("illegal " + (KA || "token") + " '" + $A + "' (" + (kA ? kA + ", " : "") + "line " + Z.line + ")")
        }

        function R() {
            var $A = [],
                KA;
            do {
                if ((KA = Y()) !== '"' && KA !== "'") throw M(KA);
                $A.push(Y()), I(KA), KA = X()
            } while (KA === '"' || KA === "'");
            return $A.join("")
        }

        function j($A) {
            var KA = Y();
            switch (KA) {
                case "'":
                case '"':
                    return J(KA), R();
                case "true":
                case "TRUE":
                    return !0;
                case "false":
                case "FALSE":
                    return !1
            }
            try {
                return b(KA, !0)
            } catch (CA) {
                if ($A && rk.test(KA)) return KA;
                throw M(KA, "value")
            }
        }

        function P($A, KA) {
            var CA, kA;
            do
                if (KA && ((CA = X()) === '"' || CA === "'")) {
                    var fA = R();
                    if ($A.push(fA), F >= 2023) throw M(fA, "id")
                } else try {
                    $A.push([kA = S(Y()), I("to", !0) ? S(Y()) : kA])
                } catch (W1) {
                    if (KA && rk.test(CA) && F >= 2023) $A.push(CA);
                    else throw W1
                }
            while (I(",", !0));
            var Q1 = {
                options: void 0
            };
            Q1.setOption = function(W1, MA) {
                if (this.options === void 0) this.options = {};
                this.options[W1] = MA
            }, d(Q1, function(MA) {
                if (MA === "option") YA(Q1, MA), I(";");
                else throw M(MA)
            }, function() {
                DA(Q1)
            })
        }

        function b($A, KA) {
            var CA = 1;
            if ($A.charAt(0) === "-") CA = -1, $A = $A.substring(1);
            switch ($A) {
                case "inf":
                case "INF":
                case "Inf":
                    return CA * (1 / 0);
                case "nan":
                case "NAN":
                case "Nan":
                case "NaN":
                    return NaN;
                case "0":
                    return 0
            }
            if (Ow5.test($A)) return CA * parseInt($A, 10);
            if (Rw5.test($A)) return CA * parseInt($A, 16);
            if (jw5.test($A)) return CA * parseInt($A, 8);
            if (Pw5.test($A)) return CA * parseFloat($A);
            throw M($A, "number", KA)
        }

        function S($A, KA) {
            switch ($A) {
                case "max":
                case "MAX":
                case "Max":
                    return 536870911;
                case "0":
                    return 0
            }
            if (!KA && $A.charAt(0) === "-") throw M($A, "id");
            if (Mw5.test($A)) return parseInt($A, 10);
            if (_w5.test($A)) return parseInt($A, 16);
            if (Tw5.test($A)) return parseInt($A, 8);
            throw M($A, "id")
        }

        function u() {
            if (V !== void 0) throw M("package");
            if (V = Y(), !rk.test(V)) throw M(V, "name");
            E = E.define(V), I(";")
        }

        function g() {
            var $A = X(),
                KA;
            switch ($A) {
                case "weak":
                    KA = D || (D = []), Y();
                    break;
                case "public":
                    Y();
                default:
                    KA = H || (H = []);
                    break
            }
            $A = R(), I(";"), KA.push($A)
        }

        function s() {
            if (I("="), F = R(), F < 2023) throw M(F, "syntax");
            I(";")
        }

        function c() {
            if (I("="), F = R(), !["2023"].includes(F)) throw M(F, "edition");
            I(";")
        }

        function v($A, KA) {
            switch (KA) {
                case "option":
                    return YA($A, KA), I(";"), !0;
                case "message":
                    return e($A, KA), !0;
                case "enum":
                    return SA($A, KA), !0;
                case "service":
                    return mA($A, KA), !0;
                case "extend":
                    return WA($A, KA), !0
            }
            return !1
        }

        function d($A, KA, CA) {
            var kA = Z.line;
            if ($A) {
                if (typeof $A.comment !== "string") $A.comment = W();
                $A.filename = am.filename
            }
            if (I("{", !0)) {
                var fA;
                while ((fA = Y()) !== "}") KA(fA);
                I(";", !0)
            } else {
                if (CA) CA();
                if (I(";"), $A && (typeof $A.comment !== "string" || G)) $A.comment = W(kA) || $A.comment
            }
        }

        function e($A, KA) {
            if (!ok.test(KA = Y())) throw M(KA, "type name");
            var CA = new dz2(KA);
            if (d(CA, function(fA) {
                    if (v(CA, fA)) return;
                    switch (fA) {
                        case "map":
                            wA(CA, fA);
                            break;
                        case "required":
                            if (F !== "proto2") throw M(fA);
                        case "repeated":
                            QA(CA, fA);
                            break;
                        case "optional":
                            if (F === "proto3") QA(CA, "proto3_optional");
                            else if (F !== "proto2") throw M(fA);
                            else QA(CA, "optional");
                            break;
                        case "oneof":
                            zA(CA, fA);
                            break;
                        case "extensions":
                            P(CA.extensions || (CA.extensions = []));
                            break;
                        case "reserved":
                            P(CA.reserved || (CA.reserved = []), !0);
                            break;
                        default:
                            if (F === "proto2" || !rk.test(fA)) throw M(fA);
                            J(fA), QA(CA, "optional");
                            break
                    }
                }), $A.add(CA), $A === E) z.push(CA)
        }

        function QA($A, KA, CA) {
            var kA = Y();
            if (kA === "group") {
                TA($A, KA);
                return
            }
            while (kA.endsWith(".") || X().startsWith(".")) kA += Y();
            if (!rk.test(kA)) throw M(kA, "type");
            var fA = Y();
            if (!ok.test(fA)) throw M(fA, "name");
            fA = L(fA), I("=");
            var Q1 = new pz2(fA, S(Y()), kA, KA, CA);
            if (d(Q1, function(tA) {
                    if (tA === "option") YA(Q1, tA), I(";");
                    else throw M(tA)
                }, function() {
                    DA(Q1)
                }), KA === "proto3_optional") {
                var W1 = new cz2("_" + fA);
                Q1.setOption("proto3_optional", !0), W1.add(Q1), $A.add(W1)
            } else $A.add(Q1);
            if ($A === E) z.push(Q1)
        }

        function TA($A, KA) {
            if (F >= 2023) throw M("group");
            var CA = Y();
            if (!ok.test(CA)) throw M(CA, "name");
            var kA = rI0.lcFirst(CA);
            if (CA === kA) CA = rI0.ucFirst(CA);
            I("=");
            var fA = S(Y()),
                Q1 = new dz2(CA);
            Q1.group = !0;
            var W1 = new pz2(kA, fA, CA, KA);
            W1.filename = am.filename, d(Q1, function(tA) {
                switch (tA) {
                    case "option":
                        YA(Q1, tA), I(";");
                        break;
                    case "required":
                    case "repeated":
                        QA(Q1, tA);
                        break;
                    case "optional":
                        if (F === "proto3") QA(Q1, "proto3_optional");
                        else QA(Q1, "optional");
                        break;
                    case "message":
                        e(Q1, tA);
                        break;
                    case "enum":
                        SA(Q1, tA);
                        break;
                    case "reserved":
                        P(Q1.reserved || (Q1.reserved = []), !0);
                        break;
                    default:
                        throw M(tA)
                }
            }), $A.add(Q1).add(W1)
        }

        function wA($A) {
            I("<");
            var KA = Y();
            if (Lw5.mapKey[KA] === void 0) throw M(KA, "type");
            I(",");
            var CA = Y();
            if (!rk.test(CA)) throw M(CA, "type");
            I(">");
            var kA = Y();
            if (!ok.test(kA)) throw M(kA, "name");
            I("=");
            var fA = new $w5(L(kA), S(Y()), KA, CA);
            d(fA, function(W1) {
                if (W1 === "option") YA(fA, W1), I(";");
                else throw M(W1)
            }, function() {
                DA(fA)
            }), $A.add(fA)
        }

        function zA($A, KA) {
            if (!ok.test(KA = Y())) throw M(KA, "name");
            var CA = new cz2(L(KA));
            d(CA, function(fA) {
                if (fA === "option") YA(CA, fA), I(";");
                else J(fA), QA(CA, "optional")
            }), $A.add(CA)
        }

        function SA($A, KA) {
            if (!ok.test(KA = Y())) throw M(KA, "name");
            var CA = new Uw5(KA);
            if (d(CA, function(fA) {
                    switch (fA) {
                        case "option":
                            YA(CA, fA), I(";");
                            break;
                        case "reserved":
                            if (P(CA.reserved || (CA.reserved = []), !0), CA.reserved === void 0) CA.reserved = [];
                            break;
                        default:
                            _A(CA, fA)
                    }
                }), $A.add(CA), $A === E) z.push(CA)
        }

        function _A($A, KA) {
            if (!ok.test(KA)) throw M(KA, "name");
            I("=");
            var CA = S(Y(), !0),
                kA = {
                    options: void 0
                };
            kA.getOption = function(fA) {
                return this.options[fA]
            }, kA.setOption = function(fA, Q1) {
                Nw5.prototype.setOption.call(kA, fA, Q1)
            }, kA.setParsedOption = function() {
                return
            }, d(kA, function(Q1) {
                if (Q1 === "option") YA(kA, Q1), I(";");
                else throw M(Q1)
            }, function() {
                DA(kA)
            }), $A.add(KA, CA, kA.comment, kA.parsedOptions || kA.options)
        }

        function YA($A, KA) {
            var CA, kA, fA = !0;
            if (KA === "option") KA = Y();
            while (KA !== "=") {
                if (KA === "(") {
                    var Q1 = Y();
                    I(")"), KA = "(" + Q1 + ")"
                }
                if (fA) {
                    if (fA = !1, KA.includes(".") && !KA.includes("(")) {
                        var W1 = KA.split(".");
                        CA = W1[0] + ".", KA = W1[1];
                        continue
                    }
                    CA = KA
                } else kA = kA ? kA += KA : KA;
                KA = Y()
            }
            var MA = kA ? CA.concat(kA) : CA,
                tA = RA($A, MA);
            kA = kA && kA[0] === "." ? kA.slice(1) : kA, CA = CA && CA[CA.length - 1] === "." ? CA.slice(0, -1) : CA, xA($A, CA, tA, kA)
        }

        function RA($A, KA) {
            if (I("{", !0)) {
                var CA = {};
                while (!I("}", !0)) {
                    if (!ok.test(qA = Y())) throw M(qA, "name");
                    if (qA === null) throw M(qA, "end of input");
                    var kA, fA = qA;
                    if (I(":", !0), X() === "{") kA = RA($A, KA + "." + qA);
                    else if (X() === "[") {
                        kA = [];
                        var Q1;
                        if (I("[", !0)) {
                            do Q1 = j(!0), kA.push(Q1); while (I(",", !0));
                            if (I("]"), typeof Q1 < "u") EA($A, KA + "." + qA, Q1)
                        }
                    } else kA = j(!0), EA($A, KA + "." + qA, kA);
                    var W1 = CA[fA];
                    if (W1) kA = [].concat(W1).concat(kA);
                    CA[fA] = kA, I(",", !0), I(";", !0)
                }
                return CA
            }
            var MA = j(!0);
            return EA($A, KA, MA), MA
        }

        function EA($A, KA, CA) {
            if (E === $A && /^features\./.test(KA)) {
                $[KA] = CA;
                return
            }
            if ($A.setOption) $A.setOption(KA, CA)
        }

        function xA($A, KA, CA, kA) {
            if ($A.setParsedOption) $A.setParsedOption(KA, CA, kA)
        }

        function DA($A) {
            if (I("[", !0)) {
                do YA($A, "option"); while (I(",", !0));
                I("]")
            }
            return $A
        }

        function mA($A, KA) {
            if (!ok.test(KA = Y())) throw M(KA, "service name");
            var CA = new ww5(KA);
            if (d(CA, function(fA) {
                    if (v(CA, fA)) return;
                    if (fA === "rpc") AA(CA, fA);
                    else throw M(fA)
                }), $A.add(CA), $A === E) z.push(CA)
        }

        function AA($A, KA) {
            var CA = W(),
                kA = KA;
            if (!ok.test(KA = Y())) throw M(KA, "name");
            var fA = KA,
                Q1, W1, MA, tA;
            if (I("("), I("stream", !0)) W1 = !0;
            if (!rk.test(KA = Y())) throw M(KA);
            if (Q1 = KA, I(")"), I("returns"), I("("), I("stream", !0)) tA = !0;
            if (!rk.test(KA = Y())) throw M(KA);
            MA = KA, I(")");
            var m1 = new qw5(fA, kA, Q1, MA, W1, tA);
            m1.comment = CA, d(m1, function(H0) {
                if (H0 === "option") YA(m1, H0), I(";");
                else throw M(H0)
            }), $A.add(m1)
        }

        function WA($A, KA) {
            if (!rk.test(KA = Y())) throw M(KA, "reference");
            var CA = KA;
            d(null, function(fA) {
                switch (fA) {
                    case "required":
                    case "repeated":
                        QA($A, fA, CA);
                        break;
                    case "optional":
                        if (F === "proto3") QA($A, "proto3_optional", CA);
                        else QA($A, "optional", CA);
                        break;
                    default:
                        if (F === "proto2" || !rk.test(fA)) throw M(fA);
                        J(fA), QA($A, "optional", CA);
                        break
                }
            })
        }
        var qA;
        while ((qA = Y()) !== null) switch (qA) {
            case "package":
                if (!K) throw M(qA);
                u();
                break;
            case "import":
                if (!K) throw M(qA);
                g();
                break;
            case "syntax":
                if (!K) throw M(qA);
                s();
                break;
            case "edition":
                if (!K) throw M(qA);
                c();
                break;
            case "option":
                YA(E, qA), I(";", !0);
                break;
            default:
                if (v(E, qA)) {
                    K = !1;
                    continue
                }
                throw M(qA)
        }
        return N(), am.filename = null, {
            package: V,
            imports: H,
            weakImports: D,
            root: Q
        }
    }
});
