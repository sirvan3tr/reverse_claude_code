var ju2 = U(($nZ, _u2) => {
    var uI1 = hI1(),
        dI1 = A4A(),
        Mu2 = gI1(),
        Zn5 = UC0(),
        Ou2 = wC0(),
        Yn5 = dI1.ucs2length,
        Jn5 = Ua(),
        Xn5 = Mu2.Validation;
    _u2.exports = qC0;

    function qC0(A, Q, B, G) {
        var Z = this,
            Y = this._opts,
            J = [void 0],
            X = {},
            I = [],
            W = {},
            K = [],
            V = {},
            H = [];
        Q = Q || {
            schema: A,
            refVal: J,
            refs: X
        };
        var D = In5.call(this, A, Q, G),
            F = this._compilations[D.index];
        if (D.compiling) return F.callValidate = N;
        var E = this._formats,
            z = this.RULES;
        try {
            var $ = M(A, Q, B, G);
            F.validate = $;
            var L = F.callValidate;
            if (L) {
                if (L.schema = $.schema, L.errors = null, L.refs = $.refs, L.refVal = $.refVal, L.root = $.root, L.$async = $.$async, Y.sourceCode) L.source = $.source
            }
            return $
        } finally {
            Wn5.call(this, A, Q, G)
        }

        function N() {
            var c = F.validate,
                v = c.apply(this, arguments);
            return N.errors = c.errors, v
        }

        function M(c, v, d, e) {
            var QA = !v || v && v.schema == c;
            if (v.schema != Q.schema) return qC0.call(Z, c, v, d, e);
            var TA = c.$async === !0,
                wA = Ou2({
                    isTop: !0,
                    schema: c,
                    isRoot: QA,
                    baseId: e,
                    root: v,
                    schemaPath: "",
                    errSchemaPath: "#",
                    errorPath: '""',
                    MissingRefError: Mu2.MissingRef,
                    RULES: z,
                    validate: Ou2,
                    util: dI1,
                    resolve: uI1,
                    resolveRef: R,
                    usePattern: u,
                    useDefault: g,
                    useCustomRule: s,
                    opts: Y,
                    formats: E,
                    logger: Z.logger,
                    self: Z
                });
            if (wA = mI1(J, Hn5) + mI1(I, Kn5) + mI1(K, Vn5) + mI1(H, Dn5) + wA, Y.processCode) wA = Y.processCode(wA, c);
            var zA;
            try {
                var SA = Function("self", "RULES", "formats", "root", "refVal", "defaults", "customRules", "equal", "ucs2length", "ValidationError", wA);
                zA = SA(Z, z, E, Q, J, K, H, Jn5, Yn5, Xn5), J[0] = zA
            } catch (_A) {
                throw Z.logger.error("Error compiling schema, function code:", wA), _A
            }
            if (zA.schema = c, zA.errors = null, zA.refs = X, zA.refVal = J, zA.root = QA ? zA : v, TA) zA.$async = !0;
            if (Y.sourceCode === !0) zA.source = {
                code: wA,
                patterns: I,
                defaults: K
            };
            return zA
        }

        function R(c, v, d) {
            v = uI1.url(c, v);
            var e = X[v],
                QA, TA;
            if (e !== void 0) return QA = J[e], TA = "refVal[" + e + "]", S(QA, TA);
            if (!d && Q.refs) {
                var wA = Q.refs[v];
                if (wA !== void 0) return QA = Q.refVal[wA], TA = j(v, QA), S(QA, TA)
            }
            TA = j(v);
            var zA = uI1.call(Z, M, Q, v);
            if (zA === void 0) {
                var SA = B && B[v];
                if (SA) zA = uI1.inlineRef(SA, Y.inlineRefs) ? SA : qC0.call(Z, SA, Q, B, c)
            }
            if (zA === void 0) P(v);
            else return b(v, zA), S(zA, TA)
        }

        function j(c, v) {
            var d = J.length;
            return J[d] = v, X[c] = d, "refVal" + d
        }

        function P(c) {
            delete X[c]
        }

        function b(c, v) {
            var d = X[c];
            J[d] = v
        }

        function S(c, v) {
            return typeof c == "object" || typeof c == "boolean" ? {
                code: v,
                schema: c,
                inline: !0
            } : {
                code: v,
                $async: c && !!c.$async
            }
        }

        function u(c) {
            var v = W[c];
            if (v === void 0) v = W[c] = I.length, I[v] = c;
            return "pattern" + v
        }

        function g(c) {
            switch (typeof c) {
                case "boolean":
                case "number":
                    return "" + c;
                case "string":
                    return dI1.toQuotedString(c);
                case "object":
                    if (c === null) return "null";
                    var v = Zn5(c),
                        d = V[v];
                    if (d === void 0) d = V[v] = K.length, K[d] = c;
                    return "default" + d
            }
        }

        function s(c, v, d, e) {
            if (Z._opts.validateSchema !== !1) {
                var QA = c.definition.dependencies;
                if (QA && !QA.every(function(xA) {
                        return Object.prototype.hasOwnProperty.call(d, xA)
                    })) throw Error("parent schema must have all required keywords: " + QA.join(","));
                var TA = c.definition.validateSchema;
                if (TA) {
                    var wA = TA(v);
                    if (!wA) {
                        var zA = "keyword schema is invalid: " + Z.errorsText(TA.errors);
                        if (Z._opts.validateSchema == "log") Z.logger.error(zA);
                        else throw Error(zA)
                    }
                }
            }
            var SA = c.definition.compile,
                _A = c.definition.inline,
                YA = c.definition.macro,
                RA;
            if (SA) RA = SA.call(Z, v, d, e);
            else if (YA) {
                if (RA = YA.call(Z, v, d, e), Y.validateSchema !== !1) Z.validateSchema(RA, !0)
            } else if (_A) RA = _A.call(Z, e, c.keyword, v, d);
            else if (RA = c.definition.validate, !RA) return;
            if (RA === void 0) throw Error('custom keyword "' + c.keyword + '"failed to compile');
            var EA = H.length;
            return H[EA] = RA, {
                code: "customRule" + EA,
                validate: RA
            }
        }
    }

    function In5(A, Q, B) {
        var G = Ru2.call(this, A, Q, B);
        if (G >= 0) return {
            index: G,
            compiling: !0
        };
        return G = this._compilations.length, this._compilations[G] = {
            schema: A,
            root: Q,
            baseId: B
        }, {
            index: G,
            compiling: !1
        }
    }

    function Wn5(A, Q, B) {
        var G = Ru2.call(this, A, Q, B);
        if (G >= 0) this._compilations.splice(G, 1)
    }

    function Ru2(A, Q, B) {
        for (var G = 0; G < this._compilations.length; G++) {
            var Z = this._compilations[G];
            if (Z.schema == A && Z.root == Q && Z.baseId == B) return G
        }
        return -1
    }

    function Kn5(A, Q) {
        return "var pattern" + A + " = new RegExp(" + dI1.toQuotedString(Q[A]) + ");"
    }

    function Vn5(A) {
        return "var default" + A + " = defaults[" + A + "];"
    }

    function Hn5(A, Q) {
        return Q[A] === void 0 ? "" : "var refVal" + A + " = refVal[" + A + "];"
    }

    function Dn5(A) {
        return "var customRule" + A + " = customRules[" + A + "];"
    }

    function mI1(A, Q) {
        if (!A.length) return "";
        var B = "";
        for (var G = 0; G < A.length; G++) B += Q(G, A);
        return B
    }
});
